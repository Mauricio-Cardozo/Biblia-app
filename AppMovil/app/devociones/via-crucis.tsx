import EstacionesScreen from "@/components/devociones/estaciones-screen";
import { VIA_CRUCIS } from "@/data/devociones/estaciones";

export default function ViaCrucisRoute() {
  return <EstacionesScreen devocion={VIA_CRUCIS} />;
}
