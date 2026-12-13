db = db.getSiblingDB("farmaciabajio");

function medir(etiqueta) {
  var e = db.recetas.find({ pacienteId: 457 }).explain("executionStats");
  print(etiqueta);
  printjson({
    plan: e.queryPlanner.winningPlan.stage || e.queryPlanner.winningPlan.inputStage.stage,
    docsExaminados: e.executionStats.totalDocsExamined,
    docsDevueltos: e.executionStats.nReturned,
    tiempoMs: e.executionStats.executionTimeMillis
  });
}

medir("ANTES del indice:");
db.recetas.createIndex({ pacienteId: 1 });
medir("DESPUES del indice:");
