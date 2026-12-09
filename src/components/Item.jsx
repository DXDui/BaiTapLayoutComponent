import React from "react";

const items = [
  {
    id: 1,
    title: "Card title",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.",
  },
  {
    id: 2,
    title: "Card title",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.",
  },
  {
    id: 3,
    title: "Card title",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.",
  },
  {
    id: 4,
    title: "Card title",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.",
  },
];

export default function Item() {
  return (
    <section className="item-container">
      <div className="item-list">
        {items.map((item) => (
          <div className="item-card" key={item.id}>
            <div className="item-image">500 x 325</div>

            <div className="item-content">
              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <button className="item-button">Find Out More!</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
