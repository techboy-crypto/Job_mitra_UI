"use client";

import { useEffect, useState } from "react";
import { usePortalState } from "@/context/PortalStateContext";
import { fetchEmployerJobById } from "@/services";
import type { BackendJobDetailDto } from "@/types";

interface LiveJobState {
  key: string | null;
  data: BackendJobDetailDto | null;
  error: string | null;
  refreshing: boolean;
}

/**
 * Loads a single owned employer job via GET /jobs/<id>/ without
 * synchronous setState inside useEffect.
 */
export function useLiveBackendJob(jobId?: string) {
  const {
    demoUser,
    authTokens,
    isBackendAuthenticated,
    isSessionReady,
    updateAuthTokens,
  } = usePortalState();

  const [state, setState] = useState<LiveJobState>({
    key: null,
    data: null,
    error: null,
    refreshing: false,
  });

  const cleanedId = jobId?.trim() ?? "";
  const canLoadBackend = Boolean(
    cleanedId &&
      isSessionReady &&
      isBackendAuthenticated &&
      authTokens?.access &&
      demoUser?.role === "employer"
  );
  const requestKey =
    canLoadBackend && authTokens?.access
      ? `${cleanedId}:${authTokens.access}`
      : null;

  useEffect(() => {
    if (!canLoadBackend || !authTokens?.access || !cleanedId || !requestKey) {
      return;
    }

    let cancelled = false;
    const accessToken = authTokens.access;
    const refreshToken = authTokens.refresh;

    fetchEmployerJobById(
      cleanedId,
      accessToken,
      refreshToken,
      updateAuthTokens
    ).then((res) => {
      if (cancelled) return;
      if (!res.ok || !res.data) {
        setState({
          key: requestKey,
          data: null,
          error:
            res.error?.status === 404
              ? "Job not found or you do not have permission to view this listing."
              : res.error?.message ?? "Unable to load job details from Django.",
          refreshing: false,
        });
        return;
      }

      setState({
        key: requestKey,
        data: res.data,
        error: null,
        refreshing: false,
      });
    });

    return () => {
      cancelled = true;
    };
  }, [canLoadBackend, authTokens, cleanedId, requestKey, updateAuthTokens]);

  const liveJob =
    canLoadBackend && state.key === requestKey ? state.data : null;
  const liveError =
    canLoadBackend && state.key === requestKey ? state.error : null;
  const loadingLive = Boolean(
    canLoadBackend &&
      requestKey &&
      (state.refreshing || (state.key !== requestKey && !liveError && !liveJob))
  );

  async function refreshLiveJob() {
    if (!authTokens?.access || !cleanedId || !requestKey) return;
    setState((prev) => ({ ...prev, refreshing: true, error: null }));
    const res = await fetchEmployerJobById(
      cleanedId,
      authTokens.access,
      authTokens.refresh,
      updateAuthTokens
    );
    if (!res.ok || !res.data) {
      setState({
        key: requestKey,
        data: null,
        error:
          res.error?.status === 404
            ? "Job not found or you do not have permission to view this listing."
            : res.error?.message ?? "Unable to load job details from Django.",
        refreshing: false,
      });
      return;
    }

    setState({
      key: requestKey,
      data: res.data,
      error: null,
      refreshing: false,
    });
  }

  function applyUpdatedJob(updated: BackendJobDetailDto) {
    setState({
      key: requestKey,
      data: updated,
      error: null,
      refreshing: false,
    });
  }

  return {
    canLoadBackend,
    liveJob,
    liveError,
    loadingLive,
    refreshLiveJob,
    applyUpdatedJob,
    authTokens,
    updateAuthTokens,
  };
}
