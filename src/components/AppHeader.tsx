import React from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { me } from '@/data';
import { Logo } from './Logo';
import { Avatar, IconButton } from './ui';

/** Top bar on Listen / Create / Refine: logo left, search, playlists and profile right. */
export function AppHeader({ showPlaylists = true }: { showPlaylists?: boolean }) {
  return (
    <View style={{ height: 56, paddingLeft: 24, paddingRight: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <Logo size={22} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
        <IconButton icon="search" label="Search" onPress={() => router.push('/search')} />
        {showPlaylists ? <IconButton icon="playlists" label="Your playlists" onPress={() => router.push('/sheets/playlists')} /> : null}
        <Pressable accessibilityRole="button" accessibilityLabel="Your profile" onPress={() => router.push('/profile')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
          <Avatar initials={me.initials} size={32} />
        </Pressable>
      </View>
    </View>
  );
}
