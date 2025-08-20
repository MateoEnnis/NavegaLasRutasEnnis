import products from '../data/products'

const delay = (ms) => new Promise(res => setTimeout(res, ms))

export async function getProducts(){
  await delay(500)
  return products
}

export async function getProductsByCategory(categoryId){
  await delay(500)
  return products.filter(p => p.category === categoryId)
}

export async function getProductById(id){
  await delay(500)
  return products.find(p => p.id === id) || null
}
