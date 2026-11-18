import { C } from "@/constants/theme";
import { S } from "@/constants/spacing";
import { R } from "@/constants/radius";
import { sharedStyles } from "@/constants/shared-styles";
import { ThemedText } from "@/components/themed-text";
import ScreenHeader from "@/components/ui/screen-header";
import type { Devocion, Estacion } from "@/data/devociones/estaciones";
import { router } from "expo-router";
import React, { useRef, useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ROMANOS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV"];

/**
 * Pantalla compartida por Vía Crucis y Vía Lucis: una estación por página,
 * deslizable de lado, con barra de progreso dorada.
 * FlatList (no FlashList) porque es un paginador de 14 ítems que usa scrollToIndex.
 */
export default function EstacionesScreen({ devocion }: { devocion: Devocion }) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList<Estacion>>(null);
  const [indice, setIndice] = useState(0);
  const total = devocion.estaciones.length;
  const progreso = useSharedValue(1 / total);

  const progresoStyle = useAnimatedStyle(() => ({
    width: `${progreso.value * 100}%`,
  }));

  const actualizar = (i: number) => {
    setIndice(i);
    progreso.value = withTiming((i + 1) / total, { duration: 280 });
  };

  const irA = (i: number) => {
    if (i < 0 || i >= total) return;
    listRef.current?.scrollToIndex({ index: i, animated: true });
    actualizar(i);
  };

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / width);
    if (i !== indice) actualizar(i);
  };

  return (
    <View style={[sharedStyles.container, { paddingTop: insets.top }]}>
      <ScreenHeader
        superLabel={devocion.subtitulo.toUpperCase()}
        title={devocion.titulo}
        showBack
        onBack={() => router.back()}
      />

      <View style={s.progresoWrap}>
        <View style={s.track}>
          <Animated.View style={[s.fill, progresoStyle]} />
        </View>
        <ThemedText style={s.counter}>
          Estación {indice + 1} de {total}
        </ThemedText>
      </View>

      <FlatList
        ref={listRef}
        data={devocion.estaciones}
        keyExtractor={(e) => String(e.numero)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScrollEnd}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        renderItem={({ item, index }) => (
          <ScrollView style={{ width }} contentContainerStyle={s.pagina}>
            <View style={s.card}>
              <ThemedText style={s.numeral}>{ROMANOS[index]}</ThemedText>
              <ThemedText style={s.estacionTitulo}>{item.titulo}</ThemedText>
              <ThemedText style={s.cita}>{item.cita}</ThemedText>

              <View style={s.antifona}>
                <ThemedText style={s.antifonaText}>
                  <ThemedText style={s.vr}>V. </ThemedText>
                  {devocion.antifona.v}
                </ThemedText>
                <ThemedText style={s.antifonaText}>
                  <ThemedText style={s.vr}>R. </ThemedText>
                  {devocion.antifona.r}
                </ThemedText>
              </View>

              <ThemedText style={s.meditacion}>{item.meditacion}</ThemedText>

              {index === total - 1 && (
                <ThemedText style={s.cierre}>Para terminar: {devocion.cierre}</ThemedText>
              )}
            </View>
          </ScrollView>
        )}
      />

      <View style={[s.nav, { paddingBottom: insets.bottom + S.lg }]}>
        <NavButton label="Anterior" disabled={indice === 0} onPress={() => irA(indice - 1)} />
        <NavButton label="Siguiente" primary disabled={indice === total - 1} onPress={() => irA(indice + 1)} />
      </View>
    </View>
  );
}

function NavButton({
  label,
  onPress,
  disabled,
  primary,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  primary?: boolean;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={[s.btn, primary ? s.btnPrimary : s.btnGhost, disabled && s.btnDisabled]}
    >
      <ThemedText style={[s.btnText, primary && s.btnTextPrimary]}>{label}</ThemedText>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  progresoWrap: { paddingHorizontal: S.xl, paddingTop: S.lg, paddingBottom: S.md },
  track: { height: 3, backgroundColor: C.navyLight, borderRadius: R.sm, overflow: "hidden" },
  fill: { height: 3, backgroundColor: C.gold, borderRadius: R.sm },
  counter: { color: C.muted, fontSize: 13, marginTop: S.sm },
  pagina: { paddingHorizontal: S.xl, paddingBottom: S.lg, flexGrow: 1 },
  card: { backgroundColor: C.navyMid, borderRadius: R.xxl, padding: S.xxl, flexGrow: 1 },
  numeral: { color: C.gold, fontSize: 44, lineHeight: 52, fontWeight: "300", letterSpacing: 2 },
  estacionTitulo: { color: C.text, fontSize: 22, lineHeight: 28, fontWeight: "700", marginTop: S.sm },
  cita: { color: C.muted, fontSize: 14, marginTop: S.xs },
  antifona: { borderLeftWidth: 2, borderLeftColor: C.gold, paddingLeft: S.md, marginTop: S.xl, gap: S.xs },
  antifonaText: { color: C.text, fontSize: 15, lineHeight: 22 },
  vr: { color: C.gold, fontWeight: "700" },
  meditacion: { color: C.text, fontSize: 17, lineHeight: 26, marginTop: S.xl, fontStyle: "italic" },
  cierre: { color: C.goldLight, fontSize: 14, lineHeight: 20, marginTop: S.xxl },
  nav: { flexDirection: "row", gap: S.md, paddingHorizontal: S.xl, paddingTop: S.lg },
  btn: { flex: 1, height: 50, borderRadius: R.full, alignItems: "center", justifyContent: "center" },
  btnGhost: { borderWidth: 1, borderColor: C.gold },
  btnPrimary: { backgroundColor: C.gold },
  btnDisabled: { opacity: 0.35 },
  btnText: { color: C.gold, fontSize: 16, fontWeight: "700" },
  btnTextPrimary: { color: C.navy },
});
