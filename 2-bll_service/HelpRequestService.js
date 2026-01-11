const Service = require('./Service.js');
const repo = require('../1-dal_repository/HelpRequestRepo.js')
class HelpRequestService extends Service {
    constructor() {
        super(repo)
    }
    async update(requestId, volunteer) {
        let result = await repo.update(requestId, volunteer);
        return result;

    }

    async getAll(filters = {}) {
        let requests =await this.repo.getAll(filters);

        if (filters.location) {
            requests = requests.filter(request => request.location === filters.location);
        }
        if (filters.status) {
            requests = requests.filter(request => request.status === filters.status);
        }
        if (filters.priority) {
            requests = requests.filter(request => request.priority === filters.priority);
        }

        return requests;
    }
    async filterByLocation(locationId, filterBy) {
        try {
            let request=helpRequests;
            const item = await request.filterByLocation(locationId,filterBy)

            if (!item) {
                const error = new Error('location not found');
                error.statusCode = 404;
                throw error;
            }
            return item;
        }
        catch (errors) {
            throw errors;
        }
    }
}

module.exports = new HelpRequestService();

