import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Logo } from '@/components/Logo';
import { Body, Caption, Chip, Display, IconButton, PrimaryButton, Title } from '@/components/ui';
import { colors, fonts } from '@/theme';

const SOUNDS = ['lofi', 'chill', 'piano', 'acoustic', 'ambient', 'jazz', 'synth', 'rain', 'study', 'night drive', 'happy', 'sad', 'workout', 'Sinhala pop', 'Tamil indie', 'baila'];

type Step = 'welcome' | 'email' | 'code' | 'sound';

/** Sign up & onboarding (flow 02): five taps to the first song. */
export default function WelcomeScreen() {
  const params = useLocalSearchParams<{ step?: Step }>();
  const [step, setStep] = useState<Step>(params.step ?? 'welcome');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [picked, setPicked] = useState<Set<string>>(new Set(['lofi', 'piano', 'rain']));

  const finish = () => router.replace('/');

  return (
    <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1, backgroundColor: colors.ink }}>
      {step !== 'welcome' ? (
        <View style={{ height: 56, paddingHorizontal: 8, justifyContent: 'center' }}>
          <IconButton icon="back" label="Back" onPress={() => (step === 'sound' && params.step ? router.back() : setStep(step === 'code' ? 'email' : 'welcome'))} />
        </View>
      ) : null}

      {step === 'welcome' && (
        <View style={{ flex: 1, paddingHorizontal: 24, paddingBottom: 16 }}>
          <View style={{ flex: 1, justifyContent: 'center', gap: 24 }}>
            <Logo size={64} />
            <Display style={{ fontSize: 34, lineHeight: 40 }}>Let the feeling play on</Display>
            <Body color={colors.smoke}>Listen, make songs with AI agents, and shape the next version with a comment.</Body>
          </View>
          <View style={{ gap: 10 }}>
            <PrimaryButton title="Continue with Apple" variant="paper" onPress={() => setStep('sound')} />
            <PrimaryButton title="Continue with Google" variant="outline" onPress={() => setStep('sound')} />
            <PrimaryButton title="Continue with email" variant="ghost" onPress={() => setStep('email')} />
            {router.canGoBack() ? (
              <Pressable accessibilityRole="button" onPress={() => router.back()} style={{ height: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Caption>Not now</Caption>
              </Pressable>
            ) : null}
          </View>
        </View>
      )}

      {step === 'email' && (
        <View style={{ flex: 1, paddingHorizontal: 24, gap: 16 }}>
          <Title>Your email</Title>
          <Caption>Sign up or sign in. We send a 6-digit code.</Caption>
          <TextInput
            autoFocus
            accessibilityLabel="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor={colors.smoke}
            style={{ height: 52, borderRadius: 16, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.graphite2, paddingHorizontal: 16, color: colors.paper, fontFamily: fonts.body, fontSize: 16 }}
          />
          <PrimaryButton title="Send code" onPress={() => setStep('code')} />
        </View>
      )}

      {step === 'code' && (
        <View style={{ flex: 1, paddingHorizontal: 24, gap: 16 }}>
          <Title>Enter the code</Title>
          <Caption>Sent to {email || 'your email'}. Resend after 60 s.</Caption>
          <TextInput
            autoFocus
            accessibilityLabel="6-digit code"
            keyboardType="number-pad"
            maxLength={6}
            value={code}
            onChangeText={(v) => {
              setCode(v);
              if (v.length === 6) setStep('sound');
            }}
            placeholder="••••••"
            placeholderTextColor={colors.dim}
            style={{ height: 64, borderRadius: 16, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.graphite2, paddingHorizontal: 16, color: colors.paper, fontFamily: fonts.mono, fontSize: 28, letterSpacing: 12, textAlign: 'center' }}
          />
          <Caption>Any 6 digits work in this preview.</Caption>
        </View>
      )}

      {step === 'sound' && (
        <View style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={{ paddingHorizontal: 24, gap: 12, paddingBottom: 16 }}>
            <Title>Pick your sound</Title>
            <Caption>Tap 3 to 10 moods or genres. Your first feed is built from these.</Caption>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
              {SOUNDS.map((s) => (
                <Chip
                  key={s}
                  size="l"
                  label={s}
                  selected={picked.has(s)}
                  onPress={() =>
                    setPicked((p) => {
                      const n = new Set(p);
                      if (n.has(s)) n.delete(s);
                      else if (n.size < 10) n.add(s);
                      return n;
                    })
                  }
                />
              ))}
            </View>
          </ScrollView>
          <View style={{ paddingHorizontal: 24, paddingBottom: 8, gap: 8 }}>
            <Text style={{ fontFamily: fonts.mono, fontSize: 12, color: colors.smoke, textAlign: 'center' }}>{picked.size} of 3–10 picked</Text>
            <PrimaryButton title={params.step ? 'Save' : 'Start listening'} onPress={() => (params.step ? router.back() : finish())} style={{ opacity: picked.size >= 3 ? 1 : 0.4 }} />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}
