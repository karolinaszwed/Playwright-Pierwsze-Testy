// Importuj moduły testowe z Playwright
const { test, expect } = require("@playwright/test");

// Zdefiniuj test
test("powinien otworzyć stronę Selleo, kliknąć w Contact, wypełnić imię w modalu i sprawdzić przycisk Send", async ({
  page,
}) => {
  // 1. Otwórz stronę Selleo.com i poczekaj na pełne załadowanie
  await page.goto("https://selleo.com", { waitUntil: "load" });
  await expect(page).toHaveTitle(/Selleo/);

  // 2. Kliknij w zakładkę 'Contact'
  await page.click("text=Contact");

  // 3. Poczekaj, aż modal się załaduje i jego zawartość będzie gotowa
  // Używamy 'networkidle' aby poczekać, aż wszelkie żądania sieciowe modala zakończą się.

  // 4. Sprawdź, czy przycisk 'Send' w modalu jest widoczny
  // Playwright automatycznie poczeka, aż element będzie dostępny i widoczny.
  const sendButton = page.locator('text="Send"').first();
  await expect(sendButton).toBeVisible();

  // 5. Wpisz 'Karolina' w polu 'Name'
  // Najpierw musimy zlokalizować pole wejściowe 'Name'.
  // Możemy użyć selektora po placeholderze lub etykiecie.
  // Założenie: na stronie Selleo pole 'Name' ma placeholder 'Your name' lub 'Name'.
  // Jeśli nie zadziała, sprawdź kod strony, by znaleźć właściwy selektor.
  // 4. Wpisz 'Karolina' w polu 'Name'
  // Używamy precyzyjnego selektora z placeholderem="Name"
  await page.locator('input[placeholder="Name"]').fill("Karolina");
  await page.locator('input[placeholder="Email"]').fill("k.szwed@selleo.com");
  // 5. Dodaj asercję, aby sprawdzić, czy 'Karolina' jest wpisana w polu 'Name'
  // Używamy precyzyjnego selektora z placeholderem="Name"
  await expect(page.locator('input[placeholder="Name"]')).toHaveValue(
    "Karolina"
  );
  await expect(page.locator('input[placeholder="Email"]')).toHaveValue(
    "k.szwed@selleo.com"
  );
  console.log(
    "Test zakończony pomyślnie: Strona otwarta, kliknięto Contact, imię wpisane, przycisk Send widoczny."
  );
});

//Prompt do tego testu:
//"Napisz w JavaScript test Playwright, który otworzy stronę https://selleo.com, poczeka na jej załadowanie, kliknie na zakładkę 'Contact', a następnie sprawdzi, czy w otwartym modalu widoczny jest przycisk z tekstem 'Send', wpisze tekst 'Karolina' w polu z placeholder="Name" i zweryfikuje, czy ten tekst został poprawnie wpisany."
