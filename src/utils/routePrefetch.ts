// Public marketing pages are eagerly bundled in App.tsx for instant 0ms navigation.
// Only the internal Admin portal stays lazy-loaded.
export const loadAdminPage = () =>
  import('../pages/AdminPage').then((m) => ({ default: m.AdminPage }));

export function prefetchRoute(_rawPath?: string) {
  // Public routes are already resident in memory after initial load.
}
