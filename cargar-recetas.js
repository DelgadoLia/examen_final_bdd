db = db.getSiblingDB("farmaciabajio");

var sucursales = ["Aguascalientes", "Zacatecas", "Jalisco"];
var meds = [
  { nombre: "Paracetamol 500 mg", dosis: "1 tableta" },
  { nombre: "Amoxicilina 500 mg", dosis: "1 cápsula" },
  { nombre: "Ibuprofeno 400 mg", dosis: "1 tableta" },
  { nombre: "Omeprazol 20 mg", dosis: "1 cápsula" },
  { nombre: "Loratadina 10 mg", dosis: "1 tableta" },
  { nombre: "Metformina 850 mg", dosis: "1 tableta" }
];
var rnd = n => Math.floor(Math.random() * n);

var lote = [];
for (var i = 1; i <= 10000; i++) {
  var cuantos = 1 + rnd(3);
  var medicamentos = [];
  for (var j = 0; j < cuantos; j++) {
    var m = meds[rnd(meds.length)];
    medicamentos.push({
      nombre: m.nombre, dosis: m.dosis,
      frecuencia: "cada " + (6 + 2 * rnd(4)) + " horas",
      duracionDias: 3 + rnd(12)
    });
  }
  lote.push({
    recetaId: "Bajio" + String(i).padStart(6, "0"),
    pacienteId: 1 + rnd(2000),
    medicoId: 1 + rnd(50),
    fecha: new Date(2026, rnd(12), 1 + rnd(28)),
    sucursal: sucursales[rnd(3)],
    medicamentos: medicamentos
  });
  if (lote.length === 1000) { db.recetas.insertMany(lote); lote = []; }
}
print("Total de recetas: " + db.recetas.countDocuments());