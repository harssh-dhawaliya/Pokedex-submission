# Pokedex Application

A full-stack web application that allows users to search for Pokémon by name and view their stats, built as part of a coding challenge. The project uses a Node.js/Express backend to fetch and cache data from the [PokeAPI](https://pokeapi.co/), and a React frontend to display the data in a clean, user-friendly interface.

## Features

* **Search by Name:** Quickly look up any Pokémon by its exact name.
* **Rich Information:** Displays the Pokémon's official artwork, ID, height, weight, and elemental types.
* **Server-Side Caching:** The backend caches API responses (using `node-cache`) to ensure incredibly fast loading times for repeated queries and to reduce external API rate limiting.
* **Error Handling:** Gracefully handles invalid searches (e.g., typos or non-existent Pokémon) by displaying user-friendly error messages.

## Tech Stack

* **Backend:** Node.js, Express, Axios (for external API calls), Node-Cache, CORS
* **Frontend:** React, Axios, pure CSS for styling

## Prerequisites

To run this project locally, ensure you have the following installed on your machine:
* [Node.js](https://nodejs.org/) (v14 or higher recommended)
* npm (Node Package Manager - comes with Node.js)

---

## Installation & Setup

This project is divided into two separate directories: `backend` and `frontend`. You will need to run both concurrently in separate terminal windows.

### 1. Clone the repository
```bash
git clone [https://github.com/harssh-dhawaliya/pokedex-submission.git](https://github.com/harssh-dhawaliya/pokedex-submission.git)
cd pokedex-submission
