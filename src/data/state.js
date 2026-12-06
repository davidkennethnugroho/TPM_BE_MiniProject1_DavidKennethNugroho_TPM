
let watchList = [
  { id: 1, category: 'Anime', title: 'Frieren', genre: 'Fantasy, Adventure', rating: 9.5 },
  { id: 2, category: 'Movie', title: 'Inception', genre: 'Sci-Fi, Thriller', rating: 9.0 },
  { id: 3, category: 'Drama', title: 'Reply 1988', genre: 'Slice of Life, Comedy', rating: 9.5 }
];

export const getWatchList = (categoryFilter = 'ALL') => {
  if (categoryFilter === 'ALL') {
    return [...watchList]; 
  }
  return watchList.filter((item) => item.category === categoryFilter);
};

export const getWatchById = (id) => {
  return watchList.find((item) => item.id === id);
};

export const addWatchItem = (newItem) => {
  watchList.push(newItem);
};

export const updateWatchItem = (updatedItem) => {
  const index = watchList.findIndex((item) => item.id === updatedItem.id);
  if (index !== -1) {
    watchList = watchList.map((item) =>
      item.id === updatedItem.id ? { ...item, ...updatedItem } : item
    );
  }
};

export const deleteWatchItem = (id) => {
  watchList = watchList.filter((item) => item.id !== id);
};