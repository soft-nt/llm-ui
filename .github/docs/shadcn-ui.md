# shadcn/ui Reference

> shadcn/ui copies component source code into your project — you own and edit every file in `src/components/ui/`.

## CLI

```bash
npx shadcn@latest add <component>          # install a component
npx shadcn@latest add <component> --dry-run  # preview without writing
npx shadcn@latest add <component> --diff     # diff against existing file
npx shadcn@latest view <component>           # inspect source before installing
npx shadcn@latest search [--query "form"]    # browse available components
npx shadcn@latest docs <component>           # fetch API reference for a component
npx shadcn@latest apply --only theme         # apply theme from a preset only
```

## Importing

```tsx
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardAction } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
```

## Key Patterns

### Button
```tsx
// variants: default | outline | ghost | destructive | secondary | link
// sizes:    default | xs | sm | lg | icon | icon-xs | icon-sm | icon-lg
<Button variant="outline" size="sm" />
<Button asChild><Link href="/">Home</Link></Button>  // polymorphic

// Icons inside buttons need data-icon for correct spacing
<Button><SpinnerIcon data-icon="inline-start" /> Loading</Button>
```

### Card
```tsx
<Card>
  <CardHeader>
    <CardTitle />
    <CardDescription />
    <CardAction />  {/* top-right slot */}
  </CardHeader>
  <CardContent />
  <CardFooter />
</Card>
```

### Form inputs — always wrap with `Field`
```tsx
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"

<Field data-invalid>           {/* data-invalid / data-disabled for state styling */}
  <FieldLabel>Username</FieldLabel>
  <Input aria-invalid />
  <FieldDescription>Must be unique.</FieldDescription>
</Field>
```

### Toasts
Use `sonner` — the `toast` component is deprecated.

## Theming

All tokens live in `src/app/globals.css`. Tailwind v4 is CSS-first — no `tailwind.config.js`.

Token pairs: `primary` (surface) + `primary-foreground` (text on that surface).  
Core tokens: `background`, `foreground`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`, `sidebar-*`, `chart-1..5`, `radius`.

**Adding a custom token:**
```css
:root   { --warning: oklch(0.84 0.16 84); --warning-foreground: oklch(0.28 0.07 46); }
.dark   { --warning: oklch(0.41 0.11 46); --warning-foreground: oklch(0.99 0.02 95); }
@theme inline { --color-warning: var(--warning); --color-warning-foreground: var(--warning-foreground); }
```
Use as `bg-warning text-warning-foreground`. Colors must be **OKLCH** (not HSL).

**Radius** is a single `--radius` base; `--radius-sm` → `--radius-4xl` are derived automatically.

## Dark Mode

Install `next-themes` and wrap `layout.tsx`:
```tsx
<html lang="en" suppressHydrationWarning>
  <body>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  </body>
</html>
```

## React 19 Component Conventions

- Use `React.ComponentProps<...>` — no `forwardRef`.
- Every primitive exposes `data-slot` for Tailwind targeting.
- Use `size-4` instead of `w-4 h-4`.
- Buttons default to `cursor: default` in Tailwind v4. Override globally if needed:
  ```css
  @layer base { button:not(:disabled), [role="button"]:not(:disabled) { cursor: pointer; } }
  ```
- Animation: `tw-animate-css` (already installed) — not `tailwindcss-animate`.
