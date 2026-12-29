import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./config";
import sample from "./demoCatalog.json";

export const sampleCatalog = (kind) => Object.entries(sample[kind] || {}).map(([id, value]) => ({ ...value, id }));
export async function loadCatalog(kind) {
  if (!["courses", "campuses"].includes(kind) || !db) throw new Error("Demo catalog is not connected.");
  const snapshot = await getDocs(collection(db, kind));
  return snapshot.docs.map(d => ({ ...d.data(), id: d.id })).filter(item => item.active === true).sort((a,b) => a.name.localeCompare(b.name));
}
export function useCatalog(kind) {
  const [state, setState] = useState({ items: [], loading: true, connected: false, error: "" });
  useEffect(() => {
    let live = true;
    loadCatalog(kind).then(items => {
      if (live) setState({ items, loading: false, connected: true, error: "" });
    }).catch(() => {
      if (live) setState({ items: sampleCatalog(kind), loading: false, connected: false, error: "Live catalog unavailable. Showing sample data only; registration is disabled." });
    });
    return () => { live = false; };
  }, [kind]);
  return state;
}
