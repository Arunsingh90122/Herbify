// API simulation using localStorage
class Api {
    // Collections API
    static getCollections() {
        const collections = localStorage.getItem('collections');
        return collections ? JSON.parse(collections) : [];
    }

    static saveCollection(collection) {
        const collections = this.getCollections();
        collection.id = Utils.generateId('COL-');
        collection.timestamp = new Date().toISOString();
        collections.push(collection);
        localStorage.setItem('collections', JSON.stringify(collections));
        return collection;
    }

    static getCollectionById(id) {
        const collections = this.getCollections();
        return collections.find(c => c.id === id);
    }

    // Lab Tests API
    static getLabTests() {
        const tests = localStorage.getItem('labTests');
        return tests ? JSON.parse(tests) : [];
    }

    static saveLabTest(test) {
        const tests = this.getLabTests();
        test.id = Utils.generateId('TEST-');
        test.timestamp = new Date().toISOString();
        tests.push(test);
        localStorage.setItem('labTests', JSON.stringify(tests));
        return test;
    }

    static getLabTestsByCollectionId(collectionId) {
        const tests = this.getLabTests();
        return tests.filter(t => t.collectionId === collectionId);
    }

    // Batches API
    static getBatches() {
        const batches = localStorage.getItem('batches');
        return batches ? JSON.parse(batches) : [];
    }

    static saveBatch(batch) {
        const batches = this.getBatches();
        batch.id = Utils.generateId('BATCH-');
        batch.timestamp = new Date().toISOString();
        // Simulate blockchain transaction
        batch.txHash = `0x${Utils.generateId()}`;
        batches.push(batch);
        localStorage.setItem('batches', JSON.stringify(batches));
        return batch;
    }

    static getBatchById(id) {
        const batches = this.getBatches();
        return batches.find(b => b.id === id);
    }

    // Generate QR code data for a batch
    static generateQrData(batchId) {
        const batch = this.getBatchById(batchId);
        if (!batch) return null;
        
        return JSON.stringify({
            batchId: batch.id,
            txHash: batch.txHash,
            verifyUrl: `${window.location.origin}/trace.html?batch=${batch.id}`
        });
    }
}