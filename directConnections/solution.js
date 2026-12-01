function directConnections(connections, computer) {
let connectionCounts = 0;
for (let i = 0; i < connections.length; i++) {
let connection = connections[i]
if (connection[0] === computer || connection[1] === computer){
connectionCounts++
}
}
return connectionCounts;
}
