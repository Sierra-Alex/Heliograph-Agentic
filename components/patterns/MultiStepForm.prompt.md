Multi-step onboarding form (Figma 04 MultistepForm, 13445:35784). Built on FormCard, size md (480px card).

```jsx
<MultiStepForm onComplete={values => save(values)} />
<MultiStepForm framed defaultStep={3} defaultValues={{ fullName: "Jordan Lee", workspace: "Northwind" }} />
```

- "Step n of 4" plus a filled SteppedProgressBar, then the step's H6 title and subhead.
- Step content keeps a 300px minimum height, so the card does not jump between steps.
- Step 1, Your details: name, email, phone.
- Step 2, Workspace: name, city and postal code, seats.
- Step 3, Preferences: Monthly/Annual radios and two Toggle rows.
- Step 4, Review and create: summary lists built from the answers.
- Actions sit under a divider: Back (secondary, from step 2) and Continue (primary), which becomes Create Workspace on the last step.
- Figma shows a single "Click Me" button, secondary on steps 1 to 3. Here the forward action is primary and Back is added.
- Step 3's subhead is reworded from "Choose how we bill you…" to keep copy in second person.
