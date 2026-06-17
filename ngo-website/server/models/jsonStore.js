/**
 * models/jsonStore.js
 *
 * A minimal file-backed data store so the project runs out of the box
 * with zero external database setup (no MongoDB/Postgres required for
 * the demo/presentation). Each "collection" is a JSON array saved to
 * a .json file under server/data/.
 *
 * In a production deployment, swap this module for a real database
 * (MongoDB + Mongoose, or PostgreSQL + Prisma/Sequelize) without
 * changing the controller code much — just keep the same method names:
 * readAll(), insert(), and the file would become a real model/repository.
 */

const fs = require('fs');
const path = require('path');

class JsonStore {
  constructor(fileName) {
    this.filePath = path.join(__dirname, '..', 'data', fileName);
    this._ensureFile();
  }

  _ensureFile() {
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, '[]', 'utf-8');
    }
  }

  readAll() {
    const raw = fs.readFileSync(this.filePath, 'utf-8');
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  insert(record) {
    const records = this.readAll();
    const newRecord = {
      id: this._generateId(),
      createdAt: new Date().toISOString(),
      ...record,
    };
    records.push(newRecord);
    fs.writeFileSync(this.filePath, JSON.stringify(records, null, 2), 'utf-8');
    return newRecord;
  }

  _generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }
}

module.exports = JsonStore;
