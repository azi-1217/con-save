# ConSave Design Guidelines

## Design Approach
**System-Based Approach**: Using Material Design principles for a utility-focused expense tracking application that prioritizes functionality, data clarity, and user efficiency.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Dark Mode: 147 73% 57% (emerald green for positive financial actions)
- Light Mode: 147 73% 47% (deeper emerald for contrast)

**Supporting Colors:**
- Error/Expense Red: 0 84% 60%
- Warning/Budget Yellow: 45 93% 58%
- Success/Savings Green: 142 71% 45%
- Neutral Grays: 220 13% 91% (light) / 220 13% 18% (dark)

### Typography
**Font Stack:** Inter via Google Fonts CDN
- Headers: 600 weight, sizes 24px-32px
- Body: 400 weight, 16px base
- Data/Numbers: 500 weight for emphasis
- Labels: 500 weight, 14px

### Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, and 12
- Card padding: p-6
- Section spacing: mb-8
- Form elements: gap-4
- Grid gaps: gap-6

### Component Library

**Navigation:**
- Clean sidebar with category icons (Heroicons)
- Breadcrumb navigation for deep sections
- Mobile-first hamburger menu

**Data Display:**
- Card-based expense entries with clear typography hierarchy
- Chart containers with subtle borders and shadows
- Data tables with alternating row colors and hover states

**Forms:**
- Floating label inputs with clear validation states
- Dropdown category selectors with search
- Date pickers with calendar integration
- Currency input formatting

**Analytics Visualizations:**
- Donut charts for category breakdowns
- Line graphs for spending trends
- Progress bars for budget tracking
- Comparison cards for month-over-month data

**Interactive Elements:**
- Primary buttons: filled emerald with white text
- Secondary buttons: outline style with emerald border
- Floating action button for quick expense entry
- Filter chips for expense categorization

### Visual Hierarchy
- Monetary values prominently displayed in larger, semibold typography
- Category colors consistently applied across charts and labels
- Clear visual separation between income/expense/budget sections
- Subtle shadows and borders to define content areas

### Dark Mode Implementation
Consistent dark theme across all components including:
- Form inputs with dark backgrounds and light borders
- Chart backgrounds adapted for dark environments
- Proper contrast ratios maintained for accessibility
- Smooth theme transitions

## Key UX Principles
1. **Quick Entry**: Expense input should be accessible within 2 taps
2. **Visual Clarity**: Financial data must be immediately scannable
3. **Progressive Disclosure**: Advanced analytics hidden behind clear navigation
4. **Mobile Priority**: Touch-friendly targets and responsive layouts
5. **Data Confidence**: Clear visual feedback for all financial actions

## Icons
Use Heroicons via CDN for consistent iconography across expense categories, navigation, and action buttons.