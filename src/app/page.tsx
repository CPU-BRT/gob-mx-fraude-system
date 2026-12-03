import PortalConsultaBuscador from "@/components/portal-consulta/PortalConsultaBuscador";
import { GobMxDesignProvider } from "@/components/gobmx/GobMxDesignProvider";

export default function Home() {
  return (
    <GobMxDesignProvider>
      <PortalConsultaBuscador />
    </GobMxDesignProvider>
  );
}