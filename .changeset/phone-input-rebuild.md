---
'@nerdfish/react': major
---

Rebuild `PhoneInput` on `react-international-phone`.

- About 10 KB gzipped instead of about 107 KB. Flags load as a separate chunk on first use.
- Formats as you type and switches country when you type or paste a dial code.
- The country picker searches by name, ISO code and dial code, shows translated country names, and supports `preferredCountries` and `countries`.
- Breaking: country codes are lowercase (`'be'`), and the `react-phone-number-input` props and `scrollAreaClassName` are removed. See the v2 migration guide.
