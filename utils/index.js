export function getRootElementId(fileData) {
  const rootId = Object.keys(fileData).filter((id) => {
    return fileData[id].parent === null;
  });
  return rootId ? Number(rootId[0]) : null;
}

export function AddNewDir(data, type, parentId, name) {
  let newList = structuredClone(data);
  let id = new Date().getTime();
  let obj = {
    id,
    type,
    parent: parentId,
    children: [],
    name: name,
  };
  newList[id] = obj;
  newList[parentId].children.push(id);
  return newList;
}

export function deleteDir(data, id) {
  let newList = structuredClone(data);

  const q = [];
  q.push(id);

  while (q.length > 0) {
    const element = q.shift();
    const fileItemData = newList[element];
    const parentId = fileItemData.parent;

    if (fileItemData.children.length > 0) {
      for (const childId of fileItemData.children) {
        q.push(childId);
      }
    }

    if (parentId && newList.hasOwnProperty(parentId)) {
      newList[parentId].children = newList[parentId].children.filter(
        (childId) => childId !== element
      );
    }
    if (newList.hasOwnProperty(element)) {
      delete newList[element];
    }
  }

  return newList;
}
