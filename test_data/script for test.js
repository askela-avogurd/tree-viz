const fs = require('fs');

let nodes = [ { "id": 1, "parent_id": null, "value": 1 } ]; // дерево с корневым узлом
let count = 0, j = 1; // проверка на число детей и id узла-родителя
for (let i=1; i<100; i++) {
    let node = { "id": i+1, "parent_id": j, "value": i+1 }; // ровно по 2 ребенка каждому узлу
    if (count == 1) { // узел дважды стал родителем, меняем на следующий
        count = 0;
        j++;
    }
    else count++;

    nodes[i] = node;
}

nodes[100] = { "id": 101, "parent_id": 49, "value": 101 }; // теперь у 49 узла есть побочный ребенок

fs.writeFileSync('binary_constraint_test_100.json', JSON.stringify(nodes, null, 4), 'utf8');
