import { Navigate } from "react-router-dom";
import { supabase } from "../services/supabase";
import { useAuth } from "../context/useAuth";
import Aviso from "../components/common/Aviso";

function RotaProtegida({ children }) {
  const { sessao } = useAuth();

  if (!supabase) return <Navigate to="/login" replace />;

  if (sessao === undefined) return <Aviso>Carregando...</Aviso>;
  return sessao ? children : <Navigate to="/login" replace />;
}

export default RotaProtegida;
