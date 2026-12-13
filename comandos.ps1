# Red, servidor de configuracion y shards
docker network create red-shard

docker run -d --name cfg1 --network red-shard mongo:7 mongod --configsvr --replSet rsConfig --port 27019 --bind_ip_all
docker run -d --name shard1 --network red-shard mongo:7 mongod --shardsvr --replSet rsShard1 --port 27018 --bind_ip_all
docker run -d --name shard2 --network red-shard mongo:7 mongod --shardsvr --replSet rsShard2 --port 27018 --bind_ip_all

# Inicializar cada replica set de un miembro (esperar unos segundos antes)
docker exec cfg1 mongosh --port 27019 --quiet --eval "rs.initiate({_id:'rsConfig', configsvr:true, members:[{_id:0, host:'cfg1:27019'}]})"
docker exec shard1 mongosh --port 27018 --quiet --eval "rs.initiate({_id:'rsShard1', members:[{_id:0, host:'shard1:27018'}]})"
docker exec shard2 mongosh --port 27018 --quiet --eval "rs.initiate({_id:'rsShard2', members:[{_id:0, host:'shard2:27018'}]})"

# mongos (esperar unos segundos antes)
docker run -d --name mongos --network red-shard -p 27030:27017 mongo:7 mongos --configdb rsConfig/cfg1:27019 --bind_ip_all

# Registrar los shards
docker exec mongos mongosh --quiet --eval "sh.addShard('rsShard1/shard1:27018'); sh.addShard('rsShard2/shard2:27018')"

# Cargar ventas con shard key hash
Get-Content cargar-ventas.js | docker exec -i mongos mongosh --quiet