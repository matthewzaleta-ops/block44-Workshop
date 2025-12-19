import logo from "./logo.svg";
import "./App.css";

import React, { useState } from "react";
import "./App.css";
import { sampleRecipes } from "./sampleData";

function App() {
  const [recipes, setRecipes] = useState(sampleRecipes);

  }
    {
      id: 1,
      title: "Spaghetti Aglio e Olio",
      ingredients: [
        "Spaghetti",
        "Garlic",
        "Olive oil",
        "Chili flakes",
        "Parsley",
      ],
      steps: [
        "Cook pasta",
        "Sauté garlic in oil",
        "Toss pasta with oil & garlic",
        "Serve",
      ],
    },
    {
      id: 2,
      title: "Avocado Toast",
      ingredients: ["Bread", "Avocado", "Lemon", "Salt", "Pepper"],
      steps: ["Toast bread", "Mash avocado with lemon", "Spread and season"],
    },
  ]);
  const [selectedId, setSelectedId] = useState(recipes[0].id);
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newIngredients, setNewIngredients] = useState("");
  const [newSteps, setNewSteps] = useState("");

  const selected = recipes.find((r) => r.id === selectedId);

  function addRecipe(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const next = {
      id: Date.now(),
      title: newTitle.trim(),
      ingredients: newIngredients
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      steps: newSteps
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    setRecipes([next, ...recipes]);
    setNewTitle("");
    setNewIngredients("");
    setNewSteps("");
    setShowForm(false);
    setSelectedId(next.id);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Recipe App</h1>
        <button className="btn" onClick={() => setShowForm((s) => !s)}>
          {showForm ? "Close" : "Add Recipe"}
        </button>
      </header>

      {showForm && (
        <form className="recipe-form" onSubmit={addRecipe}>
          <input
            placeholder="Title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <input
            placeholder="Ingredients (comma separated)"
            value={newIngredients}
            onChange={(e) => setNewIngredients(e.target.value)}
          />
          <textarea
            placeholder="Steps (one per line)"
            value={newSteps}
            onChange={(e) => setNewSteps(e.target.value)}
          />
          <button className="btn" type="submit">
            Save
          </button>
        </form>
      )}

      <div className="content">
        <aside className="sidebar">
          <h2>Recipes</h2>
          <ul className="recipe-list">
            {recipes.map((r) => (
              <li
                key={r.id}
                className={r.id === selectedId ? "active" : ""}
                onClick={() => setSelectedId(r.id)}
              >
                {r.title}
              </li>
            ))}
          </ul>
        </aside>

        <main className="detail">
          {selected ? (
            <>
              <h2>{selected.title}</h2>
              <section>
                <h3>Ingredients</h3>
                <ul>
                  {selected.ingredients.map((ing, i) => (
                    <li key={i}>{ing}</li>
                  ))}
                </ul>
              </section>
              <section>
                <h3>Steps</h3>
                <ol>
                  {selected.steps.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ol>
              </section>
            </>
          ) : (
            <p>Select a recipe to view details.</p>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
