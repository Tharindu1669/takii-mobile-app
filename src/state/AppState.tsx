import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Playlist, Track, forYou, playlists as seedPlaylists, trackById } from '@/data';

/**
 * App-wide dummy state: what is playing, likes, playlists, and a toast.
 * Playback is simulated with a timer. Swap this for a real audio engine
 * (expo-audio + the stream-service signed URLs) when the backend is ready.
 */

type Toast = { id: number; message: string; undo?: () => void } | null;

type AppState = {
  current: Track;
  playing: boolean;
  position: number;
  playingFrom: string;
  queue: string[];
  liked: Set<string>;
  playlists: Playlist[];
  playlistTracks: Record<string, Set<string>>;
  toast: Toast;
  play: (id: string, from?: string) => void;
  toggle: () => void;
  seek: (sec: number) => void;
  next: () => void;
  prev: () => void;
  toggleLike: (id: string) => void;
  playNext: (id: string) => void;
  addToQueue: (id: string) => void;
  togglePlaylistTrack: (playlistId: string, trackId: string) => void;
  createPlaylist: (name: string) => string;
  showToast: (message: string, undo?: () => void) => void;
  hideToast: () => void;
};

const Ctx = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [currentId, setCurrentId] = useState('t1');
  const [playing, setPlaying] = useState(true);
  const [position, setPosition] = useState(72);
  const [playingFrom, setPlayingFrom] = useState('For you · Calm');
  const [queue, setQueue] = useState<string[]>(forYou);
  const [liked, setLiked] = useState<Set<string>>(new Set(['t1', 't3']));
  const [playlists, setPlaylists] = useState<Playlist[]>(seedPlaylists);
  const [playlistTracks, setPlaylistTracks] = useState<Record<string, Set<string>>>({ p1: new Set(['t6']), p2: new Set(), p3: new Set(['t2', 't5']) });
  const [toast, setToast] = useState<Toast>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const current = trackById(currentId);

  const next = useCallback(() => {
    const i = queue.indexOf(currentId);
    setCurrentId(queue[(i + 1) % queue.length] ?? queue[0]);
    setPosition(0);
  }, [queue, currentId]);

  // Simulated playback clock.
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setPosition((p) => {
        if (p + 1 >= current.duration) {
          setTimeout(next, 0);
          return 0;
        }
        return p + 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [playing, current.duration, next]);

  const play = useCallback((id: string, from?: string) => {
    setCurrentId(id);
    setPosition(0);
    setPlaying(true);
    if (from) setPlayingFrom(from);
    setQueue((q) => (q.includes(id) ? q : [id, ...q]));
  }, []);

  const prev = useCallback(() => {
    if (position > 3) return setPosition(0);
    const i = queue.indexOf(currentId);
    setCurrentId(queue[(i - 1 + queue.length) % queue.length]);
    setPosition(0);
  }, [position, queue, currentId]);

  const showToast = useCallback((message: string, undo?: () => void) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, undo });
    toastTimer.current = setTimeout(() => setToast(null), 3500);
  }, []);

  const value = useMemo<AppState>(
    () => ({
      current, playing, position, playingFrom, queue, liked, playlists, playlistTracks, toast,
      play,
      toggle: () => setPlaying((p) => !p),
      seek: (sec) => setPosition(Math.max(0, Math.min(current.duration - 1, sec))),
      next,
      prev,
      toggleLike: (id) =>
        setLiked((s) => {
          const n = new Set(s);
          n.has(id) ? n.delete(id) : n.add(id);
          return n;
        }),
      playNext: (id) =>
        setQueue((q) => {
          const rest = q.filter((x) => x !== id);
          const i = rest.indexOf(currentId);
          rest.splice(i + 1, 0, id);
          return rest;
        }),
      addToQueue: (id) => setQueue((q) => [...q.filter((x) => x !== id), id]),
      togglePlaylistTrack: (pid, tid) =>
        setPlaylistTracks((m) => {
          const s = new Set(m[pid] ?? []);
          s.has(tid) ? s.delete(tid) : s.add(tid);
          return { ...m, [pid]: s };
        }),
      createPlaylist: (name) => {
        const id = `p${Date.now()}`;
        setPlaylists((ps) => [{ id, name, count: 0, cover: 'ring' }, ...ps]);
        setPlaylistTracks((m) => ({ ...m, [id]: new Set() }));
        return id;
      },
      showToast,
      hideToast: () => setToast(null),
    }),
    [current, playing, position, playingFrom, queue, liked, playlists, playlistTracks, toast, play, next, prev, showToast, currentId],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp must be used inside AppStateProvider');
  return v;
}
