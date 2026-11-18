import EstacionesScreen from "@/components/devociones/estaciones-screen";
import { VIA_LUCIS } from "@/data/devociones/estaciones";

export default function ViaLucisRoute() {
  return <EstacionesScreen devocion={VIA_LUCIS} />;
}
