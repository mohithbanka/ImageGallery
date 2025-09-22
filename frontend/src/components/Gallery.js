import React, { useState, useEffect } from "react";
import { fetchImages } from "../api";
import SearchBar from "./SearchBar";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [search, setSearch] = useState("");

  const loadImages = async () => {
    try {
      const { data } = await fetchImages(page, search);
      setImages(data.images);
      setPages(data.pages);
    } catch (err) {
      console.error("Error fetching images:", err);
    }
  };

  useEffect(() => {
    loadImages();
  }, [page]);

  const handleSearch = () => {
    setPage(1);
    loadImages();
  };

  return (
    <div>
      <SearchBar search={search} setSearch={setSearch} onSearch={handleSearch} />
      <div className="gallery">
        {images.length > 0 ? (
          images.map((img) => (
            <div key={img._id} className="card">
              <img src={img.thumbnail} alt={img.title} />
              <h3>{img.title}</h3>
              <p>{img.description}</p>
              <small>{new Date(img.uploadDate).toLocaleDateString()}</small>
            </div>
          ))
        ) : (
          <p className="no-results">No results found</p>
        )}
      </div>
      {images.length > 0 && (
        <div className="pagination">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={page === i + 1 ? "active" : ""}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;