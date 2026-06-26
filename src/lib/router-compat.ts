// Compatibility shim so ported pages can keep using react-router-dom-style hooks
// while routing is actually handled by @tanstack/react-router.
import {
  useNavigate as tsrUseNavigate,
  useParams as tsrUseParams,
  useLocation as tsrUseLocation,
  useSearch as tsrUseSearch,
  Link as TsrLink,
} from "@tanstack/react-router";

export function useNavigate() {
  const nav = tsrUseNavigate();
  return (to: string) => {
    // Support strings like "/history?month=3"
    const [pathname, search] = to.split("?");
    if (search) {
      const params: Record<string, string> = {};
      new URLSearchParams(search).forEach((v, k) => (params[k] = v));
      nav({ to: pathname as any, search: params as any });
    } else {
      nav({ to: pathname as any });
    }
  };
}

export function useParams<T extends Record<string, string> = Record<string, string>>(): T {
  return tsrUseParams({ strict: false }) as T;
}

export function useLocation() {
  const loc = tsrUseLocation();
  const search = tsrUseSearch({ strict: false }) as Record<string, string>;
  const searchStr = search
    ? "?" +
      Object.entries(search)
        .map(([k, v]) => `${k}=${v}`)
        .join("&")
    : "";
  return { pathname: loc.pathname, search: searchStr, hash: loc.hash, state: null };
}

export const Link = TsrLink as any;
