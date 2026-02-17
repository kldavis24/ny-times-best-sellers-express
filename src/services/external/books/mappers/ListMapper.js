const List = require('../../../../models/List');

class ListMapper {
    static fromExternal(data) {
        return new List({
            id: data.list_id,
            name: data.list_name,
            encoding: data.list_name_encoded,
        });
    }
}

module.exports = ListMapper;
