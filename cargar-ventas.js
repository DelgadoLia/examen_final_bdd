sh.enableSharding("farmaciabajio");
db = db.getSiblingDB("farmaciabajio");
sh.shardCollection("farmaciabajio.ventas", { folio: "hashed" });

var sucursales = ["Aguascalientes", "Zacatecas", "Jalisco"];
var rnd = n => Math.floor(Math.random() * n);

var lote = [];
for (var i = 1; i <= 50000; i++) {
  lote.push({
    folio: "V-" + String(i).padStart(6, "0"),
    sucursal: sucursales[rnd(3)],
    fecha: new Date(2026, rnd(12), 1 + rnd(28)),
    cliente: 1 + rnd(5000),
    total: Math.round((20 + Math.random() * 1980) * 100) / 100
  });
  if (lote.length === 1000) { db.ventas.insertMany(lote); lote = []; }
}
print("Total de ventas: " + db.ventas.countDocuments());

// Reparto por shard
db.ventas.getShardDistribution();

// Busqueda por folio (1 shard) y por sucursal (2 shards)
printjson(db.ventas.find({ folio: "V-001234" }).explain("executionStats").queryPlanner.winningPlan);
printjson(db.ventas.find({ sucursal: "Jalisco" }).explain("executionStats").queryPlanner.winningPlan);