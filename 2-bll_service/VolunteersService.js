const Service = require('./Service.js');
const repo = require('../1-dal_repository/VolunteersRepos.js')
class VolunteersService extends Service {
    constructor() {
        super(repo)
    }
    async update(requestId, volunteer) {
        let result = await repo.update(requestId, volunteer);
        return result;

    }}
    
    module.exports = new VolunteersService();
