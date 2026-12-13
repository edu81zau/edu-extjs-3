В Ext JS 3.4 методы find, findBy и findExact у Ext.data.Store ищут первую подходящую запись
и возвращают её индекс (0, 1, 2...) либо -1, если ничего не найдено. 
Чтобы получить саму запись (Ext.data.Record), по найденному индексу вызывают store.getAt(index).

1. store.find(...) — поиск по полю с настройками совпадения

Сигнатура в Ext JS 3.4:
store.find(property, value, [startIndex], [anyMatch], [caseSensitive])

По умолчанию ищет совпадение с начала строки (anyMatch: false) и без учёта регистра (caseSensitive: false).

Если передать anyMatch: true — ищет подстроку в любом месте строки.

    const query = searchField.getValue().trim();
    
    // Вариант 1А: поиск по началу fullName (без учёта регистра)
    const idxStart = employeeArrayStore.find('fullName', query);
    
    // Вариант 1Б: поиск подстроки в любом месте fullName (например, "developer" или "boss")
    const idxSubstring = employeeArrayStore.find('fullName', query, 0, true, false);
    
    // Вариант 1В: поиск по началу с учётом регистра
    const idxCaseSensitive = employeeArrayStore.find('fullName', query, 0, false, true);

2. store.findBy(...) — гибкий поиск по произвольной функции

Сигнатура в Ext JS 3.4:
store.findBy(fn, [scope], [startIndex])

Функция fn(record, id) вызывается для каждой записи: когда она вернёт true, поиск остановится и
вернёт индекс этой записи. Это лучший вариант, когда нужно проверить сразу несколько полей или 
сделать сложное условие (например, учитывать текущий выбранный отдел).

    const query = searchField.getValue().trim().toLowerCase();
    const selectedDept = deptComboBox.getValue(); // например, 'DEV' или пусто
    
    // Вариант 2А: поиск по fullName ИЛИ по id (без учёта регистра)
    const idxByFields = employeeArrayStore.findBy(function (record) {
    const name = String(record.get('fullName') || '').toLowerCase();
    const id = String(record.get('id') || '').toLowerCase();
    return name.indexOf(query) !== -1 || id.indexOf(query) !== -1;
    });
    
    // Вариант 2Б: поиск только внутри выбранного отдела (если отдел выбран)
    const idxInDept = employeeArrayStore.findBy(function (record) {
    const matchesDept = !selectedDept || record.get('codeDept') === selectedDept;
    const matchesQuery = String(record.get('fullName') || '').toLowerCase().indexOf(query) !== -1;
    return matchesDept && matchesQuery;
    });

3. store.findExact(...) — строгое точное совпадение

Сигнатура в Ext JS 3.4:
store.findExact(fieldName, value, [startIndex])

Ищет строгое равенство (=== / точное совпадение значения поля, без поиска подстроки и «похожих» строк). 
Очень удобно для точных идентификаторов и кодов, например по id ('201') или codeDept ('DEV'), 
а также когда нужно проверить точное совпадение строки fullName.

    const query = searchField.getValue().trim();
    
    // Вариант 3А: точное совпадение по ID сотрудника (например, "201")
    const idxByExactId = employeeArrayStore.findExact('id', query);
    
    // Вариант 3Б: точное совпадение по полному значению fullName
    const idxByExactName = employeeArrayStore.findExact('fullName', query);

Короткая памятка: чем они отличаются на практике

find — быстрый поиск по одному полю, когда нужно управлять началом строки / подстрокой (anyMatch) и
регистром (caseSensitive).

findBy — когда условие сложнее одного поля (например, «имя содержит текст И отдел совпадает» или «ID больше 200»).

findExact — когда нужно строгое совпадение без частичного угадывания (например, точный ID '102').

Все три метода возвращают только первую найденную запись и не фильтруют сам store (в отличие от store.filter(...)).