import styles from "./product.module.css";

const nutrients = [
  ["calories", "Calories", ""],
  ["fatG", "Fat", "g", "fat"],
  ["carbohydratesG", "Carbohydrates", "g"],
  ["fibreG", "Fibre", "g", "fibre"],
  ["sugarsG", "Sugars", "g", "sugars"],
  ["proteinG", "Protein", "g"],
  ["cholesterolMg", "Cholesterol", "mg"],
  ["sodiumMg", "Sodium", "mg", "sodium"],
  ["potassiumMg", "Potassium", "mg", "potassium"],
  ["calciumMg", "Calcium", "mg", "calcium"],
  ["ironMg", "Iron", "mg", "iron"],
  ["caffeineMg", "Caffeine", "mg"],
];

function formatRange(value, range) {
  return range ? `${range.min}–${range.max}` : value;
}

export default function ProductFacts({ product }) {
  const { nutrition, ingredients, certification, includedSlugs } = product;
  return (
    <section className={styles.facts} aria-label="Product information">
      <details open>
        <summary>Ingredients</summary>
        <p>{ingredients.join(", ")}.</p>
        {certification && <p>Certified by {certification}</p>}
      </details>
      <details>
        <summary>Nutrition facts</summary>
        {includedSlugs && <p>Values vary by flavour. See each flavour below for its individual nutrition facts.</p>}
        <table>
          <caption>Per can ({nutrition.servingSizeMl} ml)</caption>
          <thead><tr><th>Nutrient</th><th>Amount</th><th>Daily value</th></tr></thead>
          <tbody>
            {nutrients.map(([key, label, unit, dailyKey]) => {
              const amount = formatRange(nutrition[key], nutrition.ranges?.[key]);
              const daily = formatRange(nutrition.dailyValuePercent[dailyKey], nutrition.dailyValuePercentRanges?.[dailyKey]);
              if (amount == null) return null;
              return (
                <tr key={key}>
                  <th scope="row">{label}</th>
                  <td>{amount} {unit}</td>
                  <td>{daily == null ? "—" : `${daily}%`}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </details>
    </section>
  );
}
