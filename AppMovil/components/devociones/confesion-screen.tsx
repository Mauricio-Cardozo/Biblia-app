import { C } from "@/constants/theme";
import { S } from "@/constants/spacing";
import { R } from "@/constants/radius";
import { sharedStyles } from "@/constants/shared-styles";
import { ThemedText } from "@/components/themed-text";
import ScreenHeader from "@/components/ui/screen-header";
import { ACTO_CONTRICION, EXAMEN, PASOS_CONFESION, RITO } from "@/data/devociones/confesion";
import { router } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown, ZoomIn } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

/**
 * Preparación para la Confesión.
 *
 * Privacidad: lo que se marca en el examen vive SOLO en memoria (useState).
 * No se guarda en AsyncStorage ni se exporta; al salir de la pantalla se borra.
 * Mantenerlo así a propósito: es información muy íntima.
 */
export default function ConfesionScreen() {
  const insets = useSafeAreaInsets();
  const [marcadas, setMarcadas] = useState<Set<string>>(new Set());
  const [abierto, setAbierto] = useState<string | null>(EXAMEN[0].id);

  const toggle = (key: string) => {
    setMarcadas((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <View style={[sharedStyles.container, { paddingTop: insets.top }]}>
      <ScreenHeader
        superLabel="SACRAMENTO DE LA RECONCILIACIÓN"
        title="Confesión"
        showBack
        onBack={() => router.back()}
      />
      <ScrollView contentContainerStyle={[s.content, { paddingBottom: insets.bottom + S.massive }]}>
        <Seccion titulo="Cinco pasos">
          {PASOS_CONFESION.map((p, i) => (
            <View key={p.titulo} style={s.paso}>
              <View style={s.pasoNum}>
                <ThemedText style={s.pasoNumText}>{i + 1}</ThemedText>
              </View>
              <View style={s.flex}>
                <ThemedText style={s.pasoTitulo}>{p.titulo}</ThemedText>
                <ThemedText style={s.pasoDetalle}>{p.detalle}</ThemedText>
              </View>
            </View>
          ))}
        </Seccion>

        <Seccion
          titulo="Examen de conciencia"
          accion={marcadas.size > 0 ? { label: "Borrar marcas", onPress: () => setMarcadas(new Set()) } : undefined}
        >
          <ThemedText style={s.nota}>Lo que marques no se guarda: se borra al salir.</ThemedText>
          {EXAMEN.map((bloque) => {
            const abiertoEste = abierto === bloque.id;
            const count = bloque.preguntas.filter((_, i) => marcadas.has(`${bloque.id}-${i}`)).length;
            return (
              <View key={bloque.id} style={s.bloque}>
                <TouchableOpacity
                  onPress={() => setAbierto(abiertoEste ? null : bloque.id)}
                  style={s.bloqueHead}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: abiertoEste }}
                >
                  <ThemedText style={s.bloqueTitulo}>{bloque.mandamiento}</ThemedText>
                  {count > 0 && (
                    <Animated.View entering={ZoomIn} style={s.badge}>
                      <ThemedText style={s.badgeText}>{count}</ThemedText>
                    </Animated.View>
                  )}
                  <ThemedText style={[s.chevron, abiertoEste && s.chevronOpen]}>›</ThemedText>
                </TouchableOpacity>
                {abiertoEste &&
                  bloque.preguntas.map((q, i) => {
                    const key = `${bloque.id}-${i}`;
                    const on = marcadas.has(key);
                    return (
                      <Animated.View key={key} entering={FadeInDown.delay(i * 40).duration(200)}>
                        <TouchableOpacity
                          onPress={() => toggle(key)}
                          style={s.pregunta}
                          activeOpacity={0.7}
                          accessibilityRole="checkbox"
                          accessibilityState={{ checked: on }}
                        >
                          <View style={[s.check, on && s.checkOn]}>
                            {on && <ThemedText style={s.checkMark}>✓</ThemedText>}
                          </View>
                          <ThemedText style={[s.preguntaText, on && s.preguntaTextOn]}>{q}</ThemedText>
                        </TouchableOpacity>
                      </Animated.View>
                    );
                  })}
              </View>
            );
          })}
        </Seccion>

        <Seccion titulo="En el confesionario">
          <ThemedText style={s.texto}>{RITO.inicio}</ThemedText>
          <ThemedText style={[s.texto, s.separado]}>{RITO.presentacion}</ThemedText>
          <ThemedText style={[s.texto, s.muted, s.separado]}>{RITO.final}</ThemedText>
        </Seccion>

        <Seccion titulo="Acto de contrición">
          <ThemedText style={[s.texto, s.oracion]}>{ACTO_CONTRICION}</ThemedText>
        </Seccion>
      </ScrollView>
    </View>
  );
}

function Seccion({
  titulo,
  children,
  accion,
}: {
  titulo: string;
  children: React.ReactNode;
  accion?: { label: string; onPress: () => void };
}) {
  return (
    <View style={s.seccion}>
      <View style={s.seccionHead}>
        <ThemedText style={s.seccionTitulo}>{titulo.toUpperCase()}</ThemedText>
        {accion && (
          <TouchableOpacity onPress={accion.onPress} activeOpacity={0.7} accessibilityRole="button">
            <ThemedText style={s.accion}>{accion.label}</ThemedText>
          </TouchableOpacity>
        )}
      </View>
      <View style={s.card}>{children}</View>
    </View>
  );
}

const s = StyleSheet.create({
  content: { padding: S.lg },
  flex: { flex: 1 },
  seccion: { marginTop: S.lg },
  seccionHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: S.sm },
  seccionTitulo: { color: C.gold, fontSize: 12, fontWeight: "700", letterSpacing: 2 },
  accion: { color: C.muted, fontSize: 13, textDecorationLine: "underline" },
  card: { backgroundColor: C.navyMid, borderRadius: R.xl, padding: S.xl },
  paso: { flexDirection: "row", gap: S.md, marginBottom: S.md },
  pasoNum: {
    width: 30,
    height: 30,
    borderRadius: R.full,
    backgroundColor: C.navyLight,
    borderWidth: 1,
    borderColor: C.goldDim,
    alignItems: "center",
    justifyContent: "center",
  },
  pasoNumText: { color: C.gold, fontWeight: "700", fontSize: 14 },
  pasoTitulo: { color: C.text, fontSize: 16, fontWeight: "700" },
  pasoDetalle: { color: C.muted, fontSize: 14, lineHeight: 20, marginTop: 2 },
  nota: { color: C.muted, fontSize: 13, marginBottom: S.sm, fontStyle: "italic" },
  bloque: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: C.goldDim },
  bloqueHead: { flexDirection: "row", alignItems: "center", paddingVertical: S.md, gap: S.sm },
  bloqueTitulo: { flex: 1, color: C.text, fontSize: 15, fontWeight: "600" },
  badge: {
    minWidth: 22,
    height: 22,
    borderRadius: R.full,
    backgroundColor: C.gold,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  badgeText: { color: C.navy, fontSize: 12, lineHeight: 16, fontWeight: "700" },
  chevron: { color: C.gold, fontSize: 24 },
  chevronOpen: { transform: [{ rotate: "90deg" }] },
  pregunta: { flexDirection: "row", gap: S.md, paddingVertical: S.sm, paddingLeft: S.xs },
  check: {
    width: 22,
    height: 22,
    borderRadius: R.sm,
    borderWidth: 1.5,
    borderColor: C.gold,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  checkOn: { backgroundColor: C.gold },
  checkMark: { color: C.navy, fontSize: 14, lineHeight: 18, fontWeight: "800" },
  preguntaText: { flex: 1, color: C.muted, fontSize: 15, lineHeight: 22 },
  preguntaTextOn: { color: C.text },
  texto: { color: C.text, fontSize: 16, lineHeight: 24 },
  separado: { marginTop: S.md },
  muted: { color: C.muted },
  oracion: { fontStyle: "italic", lineHeight: 26 },
});
