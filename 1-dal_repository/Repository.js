class Repository {

    constructor(data) {
        this.data = data;
    }

    async getAll() {
        try {
            return await this.data;
        }
        catch (error) {
            console.log(error);
            throw Error('error getting the list of data');
        }
    }
    async get(id) {
        try {
            const item = await this.data.filter(elem => elem.id == id);
            if (!item && !item[0]) {
                const error = new Error('Item not found');
                error.statusCode = 404;
                throw error;
            }

            return item[0];
        } catch (errors) {
            throw errors;
        }
    }
    async insert(newItem) {
        try {
            //const item = await this.model.create(data);
            this.data.push(newItem)
            item = newItem;//REMOVE THIS LINE is uding mongo
            if (item) {
                return new HttpResponse(item);
            }
            throw new Error('Something wrong happened');

        } catch (error) {
            throw error;
        }
    }
}

module.exports = Repository;
