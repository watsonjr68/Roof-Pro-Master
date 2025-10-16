```jsx
import { useMemo, useState } from "react";
import { SafeAreaView, View, Text, TextInput, FlatList, Pressable, StyleSheet } from "react-native";

const STATUS_COLOR = {
  NEW: "#60a5fa",
  CONTACTED: "#22d3ee",
  INSPECTED: "#fde047",
  ESTIMATE_SENT: "#f97316",
  CLOSED_WON: "#22c55e",
  CLOSED_LOST: "#ef4444",
};
const getStatusColor = s => STATUS_COLOR[s] || "#3b82f6";

const MOCK_LEADS = [
  { id: "L-001", name: "Smith Residence", address: { line1: "123 Main St", city: "Charlotte", state: "NC", postalCode: "28202" }, status: "NEW" },
  { id: "L-002", name: "Acme Auto (Commercial)", address: { line1: "500 Trade", city: "Charlotte", state: "NC", postalCode: "28202" }, status: "INSPECTED" },
  { id: "L-003", name: null, address: { line1: "742 Evergreen", city: "Charlotte", state: "NC", postalCode: "28203" }, status: "ESTIMATE_SENT" },
];

const formatAddress = a => `${a.line1}${a.line2 ? " " + a.line2 : ""}, ${a.city}, ${a.state} ${a.postalCode}`;

export default function App() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_LEADS;
    return MOCK_LEADS.filter(l =>
      (l.name || "").toLowerCase().includes(q) ||
      formatAddress(l.address).toLowerCase().includes(q) ||
      (l.status || "").toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <SafeAreaView style={s.root}>
      <Text style={s.title}>RoofPro Sales — Expo Preview</Text>
      <TextInput
        placeholder="Search by name, address, or status"
        placeholderTextColor="#9ca3af"
        value={query}
        onChangeText={setQuery}
        style={s.input}
      />
      <FlatList
        data={filtered}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <Pressable onPress={() => setActive(item)} style={s.card}>
            <View style={s.row}>
              <Text style={s.cardTitle}>{item.name || item.address.line1}</Text>
              <View style={[s.badge, { backgroundColor: getStatusColor(item.status) }]}> 
                <Text style={s.badgeText}>{item.status}</Text>
              </View>
            </View>
            <Text style={s.addr}>{formatAddress(item.address)}</Text>
          </Pressable>
        )}
        ListEmptyComponent={<Text style={s.empty}>No leads found</Text>}
      />
      {active && (
        <View style={s.modalWrap} pointerEvents="box-none">
          <View style={s.modal}>
            <View style={s.row}>
              <Text style={s.modalTitle}>Lead Details</Text>
              <Pressable onPress={() => setActive(null)} style={s.closeBtn}>
                <Text style={s.closeText}>Close</Text>
              </Pressable>
            </View>
            <Text style={s.addr}>{formatAddress(active.address)}</Text>
            <View style={[s.badge, { alignSelf: "flex-start", marginTop: 12, backgroundColor: getStatusColor(active.status) }]}>
              <Text style={s.badgeText}>{active.status}</Text>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0b0b0c", padding: 16 },
  title: { color: "white", fontSize: 20, fontWeight: "800", marginBottom: 12 },
  input: { backgroundColor: "#111827", color: "white", padding: 12, borderRadius: 10, borderWidth: 1, borderColor: "#1f2937", marginBottom: 10 },
  card: { backgroundColor: "#111827", borderColor: "#1f2937", borderWidth: 1, borderRadius: 12, padding: 12, marginBottom: 10 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  cardTitle: { color: "white", fontSize: 16, fontWeight: "800" },
  addr: { color: "#9ca3af", marginTop: 6 },
  badge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999 },
  badgeText: { color: "#0b0b0c", fontWeight: "800", fontSize: 12 },
  empty: { color: "#94a3b8", marginTop: 12, textAlign: "center" },
  modalWrap: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "center", alignItems: "center" },
  modal: { width: "90%", maxWidth: 520, backgroundColor: "#0b0b0c", borderColor: "#1f2937", borderWidth: 1, borderRadius: 12, padding: 16 },
  modalTitle: { color: "white", fontSize: 18, fontWeight: "800" },
  closeBtn: { borderWidth: 1, borderColor: "#374151", borderRadius: 8, paddingVertical: 6, paddingHorizontal: 10 },
  closeText: { color: "#9ca3af", fontWeight: "700" },
});
```

---