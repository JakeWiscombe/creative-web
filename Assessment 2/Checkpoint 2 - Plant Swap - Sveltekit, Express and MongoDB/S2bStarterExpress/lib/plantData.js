import Plant from '../models/Plant.js';

export async function getAll(light) {
	return Plant.find(light ? { lightNeeds: light } : {});
}

export async function getById(id) {
	return Plant.findById(id);
}

export async function create(data) {
	return Plant.create(data);
}

export async function update(id, changes) {
	return Plant.findByIdAndUpdate(id, changes, { returnDocument: 'after', runValidators: true });
}

export async function remove(id) {
	return Plant.findByIdAndDelete(id);
}
