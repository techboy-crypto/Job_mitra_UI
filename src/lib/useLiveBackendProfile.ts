"use client";

import { useEffect, useState } from "react";
import { usePortalState } from "@/context/PortalStateContext";
import { fetchProfile } from "@/services";
import type { BackendProfileData, UserRole } from "@/types";

interface LiveProfileState {
  token: string | null;
  data: BackendProfileData | null;
  error: string | null;
  refreshing: boolean;
}

/**
 * Loads the authenticated user's Django /profile/ payload for the expected role
 * without synchronous setState calls inside useEffect.
 */
export function useLiveBackendProfile(expectedRole: UserRole) {
  const {
    demoUser,
    authTokens,
    isBackendAuthenticated,
    isSessionReady,
    updateAuthTokens,
    syncProfileUser,
  } = usePortalState();

  const [state, setState] = useState<LiveProfileState>({
    token: null,
    data: null,
    error: null,
    refreshing: false,
  });

  const canLoadBackend =
    isSessionReady &&
    isBackendAuthenticated &&
    Boolean(authTokens?.access) &&
    demoUser?.role === expectedRole;

  useEffect(() => {
    if (!canLoadBackend || !authTokens?.access) return;

    let cancelled = false;
    const accessToken = authTokens.access;
    const refreshToken = authTokens.refresh;

    fetchProfile(accessToken, refreshToken, updateAuthTokens).then((res) => {
      if (cancelled) return;
      if (!res.ok || !res.data) {
        setState({
          token: accessToken,
          data: null,
          error: res.error?.message ?? "Unable to load profile from backend.",
          refreshing: false,
        });
        return;
      }

      syncProfileUser(res.data);
      setState({
        token: accessToken,
        data: res.data,
        error: null,
        refreshing: false,
      });
    });

    return () => {
      cancelled = true;
    };
  }, [canLoadBackend, authTokens, updateAuthTokens, syncProfileUser]);

  const liveProfile = canLoadBackend ? state.data : null;
  const liveError = canLoadBackend ? state.error : null;
  const loadingLive = Boolean(
    canLoadBackend &&
      authTokens?.access &&
      (state.refreshing ||
        (state.token !== authTokens.access && !liveError && !liveProfile))
  );

  async function refreshLiveProfile() {
    if (!authTokens?.access) return;
    const accessToken = authTokens.access;
    setState((prev) => ({ ...prev, refreshing: true, error: null }));
    const res = await fetchProfile(
      accessToken,
      authTokens.refresh,
      updateAuthTokens
    );
    if (!res.ok || !res.data) {
      setState((prev) => ({
        ...prev,
        token: accessToken,
        error: res.error?.message ?? "Unable to load profile from backend.",
        refreshing: false,
      }));
      return;
    }

    syncProfileUser(res.data);
    setState({
      token: accessToken,
      data: res.data,
      error: null,
      refreshing: false,
    });
  }

  function applyUpdatedProfile(updated: BackendProfileData) {
    syncProfileUser(updated);
    setState((prev) => ({
      token: authTokens?.access ?? prev.token,
      data: updated,
      error: null,
      refreshing: false,
    }));
  }

  return {
    canLoadBackend,
    liveProfile,
    liveError,
    loadingLive,
    refreshLiveProfile,
    applyUpdatedProfile,
    authTokens,
    updateAuthTokens,
  };
}
