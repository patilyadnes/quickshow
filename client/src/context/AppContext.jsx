import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useAuth, useUser } from "@clerk/clerk-react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

axios.defaults.baseURL =
  import.meta.env.VITE_BASE_URL ||
  "https://quickshow-git-main-yadnesh-patils-projects-9c74c803.vercel.app";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [shows, setShows] = useState([]);
  const [favoriteMovies, setFavoriteMovies] = useState([]);

  const image_base_url =
    import.meta.env.VITE_TMDB_IMAGE_BASE_URL ||
    "https://image.tmdb.org/t/p/original";

  const { user } = useUser();
  const { getToken } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const fetchIsAdmin = async () => {
    try {
      const { data } = await axios.get("/api/admin/is-admin", {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });
      setIsAdmin(data.isAdmin);

      if (!data.isAdmin && location.pathname.startsWith("/admin")) {
        navigate("/");
        toast.error("You are not authorized to access admin dashboard");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const fetchShows = async () => {
    try {
      const { data } = await axios.get("/api/show/all");
      if (data.success) {
        setShows(data.shows);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("API Error:", error);
      // Fallback to demo data when API is not available
      const demoShows = [
        {
          _id: "demo-1",
          movie: {
            _id: "demo-ironheart",
            title: "Ironheart",
            overview: "A genius inventor forges a suit of armor to rival any.",
            poster_path: "/bXi6IQiQDHD00JFio5ZSZOeRSBh.jpg",
            backdrop_path: "/xzdJ2BXgT9e2lH0i7gBkO0l3F6N.jpg",
            release_date: "2025-01-01",
            original_language: "en",
            tagline: "Forged from genius",
            genres: [
              { id: 28, name: "Action" },
              { id: 878, name: "Science Fiction" },
            ],
            casts: [{ id: 1, name: "Demo Actor" }],
            vote_average: 7.8,
            runtime: 130,
          },
          showDateTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
          showPrice: 12,
          occupiedSeats: {},
        },
        {
          _id: "demo-2",
          movie: {
            _id: "demo-dune",
            title: "Dune: Echoes",
            overview: "Across Arrakis, destinies intertwine in sand and spice.",
            poster_path: "/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
            backdrop_path: "/8uhWvxgU2R3U0Z1vQn0K1wAZG7G.jpg",
            release_date: "2025-02-14",
            original_language: "en",
            tagline: "The desert calls again",
            genres: [
              { id: 12, name: "Adventure" },
              { id: 878, name: "Science Fiction" },
            ],
            casts: [{ id: 2, name: "Demo Star" }],
            vote_average: 8.6,
            runtime: 155,
          },
          showDateTime: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 hours from now
          showPrice: 15,
          occupiedSeats: {},
        },
        {
          _id: "demo-3",
          movie: {
            _id: "demo-insideout",
            title: "Inside Out: Feelings",
            overview: "New emotions arrive to shake things up.",
            poster_path: "/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
            backdrop_path: "/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
            release_date: "2025-03-20",
            original_language: "en",
            tagline: "Growing up is a trip",
            genres: [
              { id: 16, name: "Animation" },
              { id: 35, name: "Comedy" },
            ],
            casts: [{ id: 3, name: "Voice Talent" }],
            vote_average: 8.3,
            runtime: 102,
          },
          showDateTime: new Date(Date.now() + 6 * 60 * 60 * 1000), // 6 hours from now
          showPrice: 10,
          occupiedSeats: {},
        },
      ];
      setShows(demoShows);
      console.log("Using demo data due to API unavailability");
    }
  };

  const fetchFavoriteMovies = async () => {
    try {
      const { data } = await axios.get("/api/user/favorites", {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });

      if (data.success) {
        setFavoriteMovies(data.movies);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchShows();
  }, []);

  useEffect(() => {
    if (user) {
      fetchIsAdmin();
      fetchFavoriteMovies();
    }
  }, [user]);

  const value = {
    axios,
    fetchIsAdmin,
    user,
    getToken,
    navigate,
    isAdmin,
    shows,
    favoriteMovies,
    fetchFavoriteMovies,
    image_base_url,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
