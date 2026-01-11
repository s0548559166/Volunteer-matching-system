const Repository = require('./Repository');
const HelpRequest = require('../data/helpRequest'); 
const enum1 = require('../data/enum');
class HelpRequestRepo extends Repository {
    constructor() {
        super(HelpRequest);
    }
    async update(requestId, volunteer) {
        // let request = HelpRequest.filter(req => req.id = requestId)
        try{
            const updatedRequest = await this.model.findOneAndUpdate(
                { _id: requestId }, 
                { 
                    $set: { 
                        volunteer: volunteer 
                    }
                },
                { new: true } 
            );
        
        if(!updatedRequest) {
            const error = new Error('Request not found');
            error.statusCode = 404;
            throw error;
        }

        return updatedRequest; 
    } catch (error) {
        console.error(error);
        throw error; 
    }
}

    

    async filterByLocation(filterString, filterId) {
        try {
            if (filterString == "location") {
                let request = HelpRequest;
                const item = await request.filter(elem => elem.location == filterId);
            }
            else {
                let request = HelpRequest;
                const item = await this.HelpRequest.filter(elem => elem.status == filterId);
            
            }
            if (!item && !item[0]) {
                const error = new Error('Item not found');

                error.statusCode = 404;
                throw error;
            }
            return item[0];
        }
        catch (error) {
            console.log(error);
            throw Error('error to filter the list by location');
        }
    }
}

module.exports = new HelpRequestRepo();
