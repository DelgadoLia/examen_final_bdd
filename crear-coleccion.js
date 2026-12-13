db = db.getSiblingDB("farmaciabajio");

db.createCollection("recetas", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["recetaId", "pacienteId", "medicoId", "fecha", "sucursal", "medicamentos"],
      properties: {
        recetaId:   { bsonType: "string" },
        pacienteId: { bsonType: "number" },
        medicoId:   { bsonType: "number" },
        fecha:      { bsonType: "date" },
        sucursal:   { enum: ["Aguascalientes", "Zacatecas", "Jalisco"] },
        medicamentos: {
          bsonType: "array",
          minItems: 1,
          items: {
            bsonType: "object",
            required: ["nombre", "dosis"],
            properties: {
              nombre: { bsonType: "string" },
              dosis:  { bsonType: "string" },
              frecuencia:   { bsonType: "string" },
              duracionDias: { bsonType: "number" }
            }
          }
        }
      }
    }
  },
  validationAction: "error"
});

// Prueba: receta incompleta (debe fallar)
try {
  db.recetas.insertOne({
    recetaId: "REC-PRUEBA-1",
    medicoId: 12,
    fecha: new Date(),
    sucursal: "Jalisco"
  });
} catch (e) {
  print("Error esperado: " + e.message);
}