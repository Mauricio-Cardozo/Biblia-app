import { C } from "@/constants/theme";
import { S } from "@/constants/spacing";
import { R } from "@/constants/radius";
import { sharedStyles } from "@/constants/shared-styles";
import { ThemedText } from "@/components/themed-text";
import ScreenHeader from "@/components/ui/screen-header";
import { ORACIONES_LATIN, type OracionLatin } from "@/data/devociones/oraciones-latin";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown, LinearTransition } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Modo = "latin" | "ambos" | "espanol";
const MODOS: { id: Modo; label: string }[] = [
  { id: "latin", label: "Latín" },
  { id: "ambos", label: "Ambos" },
  { id: "espanol", label: "Español" },
];
const STORAGE_KEY = "oraciones_latin_modo";

function esModo(v: string | null): v is Modo {
  return v === "latin" || v === "ambos" || v === "espanol";
}

/**
 * Oraciones tradicionales en latín. Cada tarjeta se expande al tocarla.
 * El selector cambia el idioma de todas a la vez y se recuerda entre sesiones.
 */
export default function OracionesLatinScreen() {
  const insets = useSafeAreaInsets();
  const [modo, setModo] = useState<Modo>("ambos");
  const [abierta, setAbierta] = useState<string | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((v) => {
        if (esModo(v)) setModo(v);
      })
      .catch((e: unknown) => {
        if (e instanceof Error) console.warn("oraciones_latin_modo:", e.message);
      });
  }, []);

  const elegirModo = (m: Modo) => {
    setModo(m);
    AsyncStorage.setItem(STORAGE_KEY, m).catch((e: unknown) => {
      if (e instanceof Error) console.warn("oraciones_latin_modo:", e.message);
    });
  };

  return (
    <View style={[sharedStyles.container, { paddingTop: insets.top }]}>
      <ScreenHeader superLabel="ORATIONES" title="Oraciones en latín" showBack onBack={() => router.back()} />
      <ScrollView contentContainerStyle={[s.content, { paddingBottom: insets.bottom + S.massive }]}>
        <View style={s.segmented} accessibilityRole="tablist">
          {MODOS.map((m) => {
            const on = modo === m.id;
            return (
              <TouchableOpacity
                key={m.id}
                onPress={() => elegirModo(m.id)}
                activeOpacity={0.8}
                accessibilityRole="tab"
                accessibilityState={{ selected: on }}
                style={[s.segment, on && s.segmentOn]}
              >
                <ThemedText style={[s.segmentText, on && s.segmentTextOn]}>{m.label}</ThemedText>
              </TouchableOpacity>
            );
          })}
        </View>

        {ORACIONES_LATIN.map((o, i) => (
          <Animated.View
            key={o.id}
            entering={FadeInDown.delay(Math.min(i * 35, 350)).duration(240)}
            layout={LinearTransition}
          >
            <TarjetaOracion
              oracion={o}
              modo={modo}
              abierta={abierta === o.id}
              onToggle={() => setAbierta(abierta === o.id ? null : o.id)}
            />
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
}

function TarjetaOracion({
  oracion,
  modo,
  abierta,
  onToggle,
}: {
  oracion: OracionLatin;
  modo: Modo;
  abierta: boolean;
  onToggle: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onToggle}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityState={{ expanded: abierta }}
      style={s.card}
    >
      <View style={s.cardHead}>
        <View style={s.flex}>
          <ThemedText style={s.cardLatin}>{oracion.tituloLatin}</ThemedText>
          <ThemedText style={s.cardEs}>{oracion.titulo}</ThemedText>
        </View>
        <ThemedText style={[s.chevron, abierta && s.chevronOpen]}>›</ThemedText>
      </View>

      {abierta && (
        <Animated.View entering={FadeInDown.duration(200)} style={s.body}>
          {oracion.cuando && <ThemedText style={s.cuando}>{oracion.cuando}</ThemedText>}
          {modo !== "espanol" && <ThemedText style={s.latin}>{oracion.latin}</ThemedText>}
          {modo === "ambos" && <View style={s.divider} />}
          {modo !== "latin" && (
            <ThemedText style={[s.espanol, modo === "ambos" && s.espanolSecundario]}>{oracion.espanol}</ThemedText>
          )}
        </Animated.View>
      )}
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  content: { padding: S.lg },
  flex: { flex: 1 },
  segmented: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: C.gold,
    borderRadius: R.full,
    padding: 3,
    marginBottom: S.xl,
  },
  segment: { flex: 1, height: 38, borderRadius: R.full, alignItems: "center", justifyContent: "center" },
  segmentOn: { backgroundColor: C.gold },
  segmentText: { color: C.gold, fontSize: 15, fontWeight: "600" },
  segmentTextOn: { color: C.navy },
  card: { backgroundColor: C.navyMid, borderRadius: R.xl, padding: S.xl, marginBottom: S.md },
  cardHead: { flexDirection: "row", alignItems: "center" },
  cardLatin: { color: C.text, fontSize: 19, fontWeight: "700", fontStyle: "italic" },
  cardEs: { color: C.muted, fontSize: 14, marginTop: 2 },
  chevron: { color: C.gold, fontSize: 28, lineHeight: 32, marginLeft: S.sm },
  chevronOpen: { transform: [{ rotate: "90deg" }] },
  body: { marginTop: S.lg },
  cuando: { color: C.gold, fontSize: 13, marginBottom: S.md },
  latin: { color: C.text, fontSize: 17, lineHeight: 27 },
  divider: { height: 1, backgroundColor: C.goldDim, marginVertical: S.md },
  espanol: { color: C.text, fontSize: 17, lineHeight: 27 },
  espanolSecundario: { color: C.muted, fontSize: 15, lineHeight: 23 },
});
