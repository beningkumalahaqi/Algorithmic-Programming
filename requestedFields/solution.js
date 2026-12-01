function requestedFields(record, requested) {
  let recordRequested = {};
  for (const name of requested){
    recordRequested[name] = record[name]
  }
  return recordRequested;
}
