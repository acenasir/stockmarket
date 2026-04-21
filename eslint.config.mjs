import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "__tests__/ai-provider*.ts",
      "__tests__/utils.test.ts",
      "components/DonatePopup.tsx",
      "components/OpenDevSocietyBranding.tsx",
      "components/SirayBanner.tsx",
      "components/UserDropdown.tsx",
      "components/watchlist/AlertsPanel.tsx",
      "components/watchlist/CreateAlertModal.tsx",
      "components/watchlist/NewsGrid.tsx",
      "components/watchlist/WatchlistStockChip.tsx",
      "components/watchlist/WatchlistTable.tsx",
      "database/**",
      "lib/actions/alert.actions.ts",
      "lib/actions/auth.actions.ts",
      "lib/ai-provider.ts",
      "lib/better-auth/**",
      "lib/inngest/**",
      "lib/kit.ts",
      "lib/nodemailer/**",
      "scripts/**",
    ],
  },
];

export default eslintConfig;
