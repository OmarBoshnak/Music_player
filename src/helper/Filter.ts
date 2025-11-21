export const trackTitleFilter = (title: string) => (track: any) =>
  track.title?.toLowerCase().includes(title.toLowerCase());

export const playlistNameFilter = (name: string) => (playlist: any) =>
  playlist.name?.toLowerCase().includes(name.toLowerCase());
