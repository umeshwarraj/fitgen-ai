import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Salad, Loader2, RefreshCw } from 'lucide-react'

// ── Calorie calculation (Mifflin-St Jeor) ──────────────────────────────────
function calcCalories(weight, height, age, goal) {
  const bmr = 10 * weight + 6.25 * height - 5 * age + 5  // male baseline
  const tdee = Math.round(bmr * 1.55)                      // moderate activity
  if (goal === 'lose_weight') return tdee - 500
  if (goal === 'build_muscle') return tdee + 300
  return tdee
}

// ── Macro split by goal ────────────────────────────────────────────────────
function calcMacros(calories, goal) {
  if (goal === 'lose_weight')   return { protein: Math.round(calories * 0.35 / 4), carbs: Math.round(calories * 0.35 / 4), fat: Math.round(calories * 0.30 / 9) }
  if (goal === 'build_muscle')  return { protein: Math.round(calories * 0.30 / 4), carbs: Math.round(calories * 0.45 / 4), fat: Math.round(calories * 0.25 / 9) }
  return                               { protein: Math.round(calories * 0.25 / 4), carbs: Math.round(calories * 0.50 / 4), fat: Math.round(calories * 0.25 / 9) }
}

// ── Meal templates per diet type & goal ───────────────────────────────────
const mealPlans = {
  non_veg: {
    lose_weight: [
      { time: 'Breakfast (7:00 AM)',          items: ['3 boiled eggs (whites only)', '1 slice whole grain toast', '1 cup green tea', '½ grapefruit'] },
      { time: 'Mid-Morning Snack (10:00 AM)', items: ['100g low-fat Greek yogurt', '1 small apple', '10 almonds'] },
      { time: 'Lunch (1:00 PM)',              items: ['150g grilled chicken breast', 'Large mixed salad (no dressing)', '½ cup brown rice', '1 glass water'] },
      { time: 'Evening Snack (4:30 PM)',      items: ['1 boiled egg', '1 cucumber', '1 cup black coffee'] },
      { time: 'Dinner (7:30 PM)',             items: ['150g baked fish (tilapia/cod)', 'Steamed broccoli & spinach', '½ cup quinoa', '1 glass water'] },
    ],
    build_muscle: [
      { time: 'Breakfast (7:00 AM)',          items: ['4 whole eggs scrambled', '2 slices whole grain toast', '1 banana', '1 cup milk'] },
      { time: 'Mid-Morning Snack (10:00 AM)', items: ['1 scoop whey protein shake', '1 cup oats with honey', '1 handful mixed nuts'] },
      { time: 'Lunch (1:00 PM)',              items: ['200g grilled chicken breast', '1.5 cups brown rice', 'Mixed vegetables stir-fry', '1 glass water'] },
      { time: 'Pre-Workout (4:00 PM)',        items: ['1 banana', '1 scoop whey protein', '1 tbsp peanut butter on rice cake'] },
      { time: 'Dinner (7:30 PM)',             items: ['200g salmon fillet', '1 cup quinoa', 'Steamed asparagus & carrots', '1 glass milk'] },
    ],
    maintain: [
      { time: 'Breakfast (7:00 AM)',          items: ['3 scrambled eggs', '2 slices whole grain toast', '1 orange', '1 cup coffee'] },
      { time: 'Mid-Morning Snack (10:00 AM)', items: ['Greek yogurt (150g)', '1 handful mixed nuts', '1 apple'] },
      { time: 'Lunch (1:00 PM)',              items: ['150g grilled chicken', '1 cup brown rice', 'Mixed salad with olive oil', '1 glass water'] },
      { time: 'Evening Snack (4:30 PM)',      items: ['1 boiled egg', '1 banana', '1 cup green tea'] },
      { time: 'Dinner (7:30 PM)',             items: ['150g grilled fish', '1 cup quinoa', 'Steamed vegetables', '1 glass water'] },
    ],
  },
  vegetarian: {
    lose_weight: [
      { time: 'Breakfast (7:00 AM)',          items: ['2 egg whites omelette with spinach', '1 slice multigrain toast', '1 cup green tea', '½ grapefruit'] },
      { time: 'Mid-Morning Snack (10:00 AM)', items: ['100g low-fat cottage cheese (paneer)', '1 small apple', '10 walnuts'] },
      { time: 'Lunch (1:00 PM)',              items: ['1 cup dal (lentil soup)', 'Large salad with lemon dressing', '½ cup brown rice', '1 glass buttermilk'] },
      { time: 'Evening Snack (4:30 PM)',      items: ['1 cup roasted chickpeas', '1 cucumber', '1 cup herbal tea'] },
      { time: 'Dinner (7:30 PM)',             items: ['Grilled paneer (100g)', 'Steamed broccoli & beans', '½ cup quinoa', '1 glass water'] },
    ],
    build_muscle: [
      { time: 'Breakfast (7:00 AM)',          items: ['3 whole eggs + 2 whites scrambled', '2 slices whole grain toast', '1 banana', '1 cup milk'] },
      { time: 'Mid-Morning Snack (10:00 AM)', items: ['1 scoop whey protein shake', '1 cup oats with honey', '1 handful almonds'] },
      { time: 'Lunch (1:00 PM)',              items: ['150g paneer bhurji', '1.5 cups brown rice', 'Mixed vegetable curry', '1 glass milk'] },
      { time: 'Pre-Workout (4:00 PM)',        items: ['1 banana', '1 scoop whey protein', '2 rice cakes with peanut butter'] },
      { time: 'Dinner (7:30 PM)',             items: ['1 cup rajma (kidney beans)', '1 cup quinoa', 'Sautéed spinach & mushrooms', '1 glass milk'] },
    ],
    maintain: [
      { time: 'Breakfast (7:00 AM)',          items: ['2 eggs + 1 cup poha', '1 glass milk', '1 orange'] },
      { time: 'Mid-Morning Snack (10:00 AM)', items: ['Greek yogurt (150g)', '1 handful mixed nuts', '1 apple'] },
      { time: 'Lunch (1:00 PM)',              items: ['1 cup dal', '2 chapatis', 'Mixed vegetable sabzi', '1 glass buttermilk'] },
      { time: 'Evening Snack (4:30 PM)',      items: ['Paneer cubes (75g)', '1 banana', '1 cup green tea'] },
      { time: 'Dinner (7:30 PM)',             items: ['1 cup chana masala', '1 cup brown rice', 'Cucumber raita', '1 glass water'] },
    ],
  },
  vegan: {
    lose_weight: [
      { time: 'Breakfast (7:00 AM)',          items: ['Smoothie: spinach, banana, almond milk, chia seeds', '1 slice whole grain toast with avocado', '1 cup green tea'] },
      { time: 'Mid-Morning Snack (10:00 AM)', items: ['1 apple', '2 tbsp almond butter', '1 cup herbal tea'] },
      { time: 'Lunch (1:00 PM)',              items: ['Large Buddha bowl: chickpeas, quinoa, roasted veggies', 'Tahini lemon dressing', '1 glass water'] },
      { time: 'Evening Snack (4:30 PM)',      items: ['1 cup edamame', '1 small orange', '1 cup green tea'] },
      { time: 'Dinner (7:30 PM)',             items: ['Lentil soup (1.5 cups)', 'Steamed broccoli & kale', '½ cup brown rice', '1 glass water'] },
    ],
    build_muscle: [
      { time: 'Breakfast (7:00 AM)',          items: ['1 scoop plant protein shake with oat milk', '1 cup oats with banana & peanut butter', '1 handful walnuts'] },
      { time: 'Mid-Morning Snack (10:00 AM)', items: ['Tofu scramble (150g)', '2 slices whole grain toast', '1 cup soy milk'] },
      { time: 'Lunch (1:00 PM)',              items: ['200g tempeh stir-fry with vegetables', '1.5 cups brown rice', '1 glass soy milk'] },
      { time: 'Pre-Workout (4:00 PM)',        items: ['1 banana', '1 scoop plant protein', '2 rice cakes with almond butter'] },
      { time: 'Dinner (7:30 PM)',             items: ['1.5 cups black bean & quinoa bowl', 'Roasted sweet potato', 'Steamed kale', '1 glass oat milk'] },
    ],
    maintain: [
      { time: 'Breakfast (7:00 AM)',          items: ['Overnight oats with chia, berries & almond milk', '1 banana', '1 cup green tea'] },
      { time: 'Mid-Morning Snack (10:00 AM)', items: ['1 cup mixed nuts & dried fruit', '1 apple'] },
      { time: 'Lunch (1:00 PM)',              items: ['Chickpea & vegetable curry', '1 cup brown rice', '1 glass water'] },
      { time: 'Evening Snack (4:30 PM)',      items: ['Hummus with carrot & celery sticks', '1 cup herbal tea'] },
      { time: 'Dinner (7:30 PM)',             items: ['Tofu & vegetable stir-fry', '1 cup quinoa', 'Miso soup', '1 glass water'] },
    ],
  },
}

const shoppingLists = {
  non_veg:     ['Chicken breast', 'Eggs', 'Salmon', 'Fish fillet', 'Greek yogurt', 'Whole grain bread', 'Brown rice', 'Quinoa', 'Broccoli', 'Spinach', 'Mixed nuts', 'Almonds', 'Bananas', 'Apples', 'Olive oil'],
  vegetarian:  ['Eggs', 'Paneer', 'Dal (lentils)', 'Chickpeas', 'Rajma', 'Greek yogurt', 'Milk', 'Whole grain bread', 'Brown rice', 'Quinoa', 'Spinach', 'Broccoli', 'Mixed nuts', 'Bananas', 'Apples'],
  vegan:       ['Tofu', 'Tempeh', 'Chickpeas', 'Lentils', 'Black beans', 'Edamame', 'Almond milk', 'Soy milk', 'Oat milk', 'Oats', 'Quinoa', 'Brown rice', 'Avocado', 'Bananas', 'Spinach', 'Kale', 'Almonds', 'Walnuts', 'Chia seeds', 'Peanut butter'],
}

function generatePlan(data) {
  const weight = parseFloat(data.weight) || 70
  const height = parseFloat(data.height) || 170
  const age    = parseFloat(data.age)    || 25
  const goal   = data.goal   || 'maintain'
  const diet   = data.diet   || 'non_veg'

  const calories = calcCalories(weight, height, age, goal)
  const macros   = calcMacros(calories, goal)
  const meals    = mealPlans[diet]?.[goal] || mealPlans.non_veg.maintain
  const shopping = shoppingLists[diet] || shoppingLists.non_veg

  return { calories, ...macros, meals, shopping }
}

export default function DietPlanner() {
  const { register, handleSubmit } = useForm({
    defaultValues: { goal: 'maintain', diet: 'non_veg' }
  })
  const [loading, setLoading] = useState(false)
  const [diet, setDiet]       = useState(null)
  const [formData, setFormData] = useState(null)

  const onSubmit = async (data) => {
    setLoading(true)
    setDiet(null)
    await new Promise(r => setTimeout(r, 1500))
    setDiet(generatePlan(data))
    setFormData(data)
    setLoading(false)
  }

  const goalLabel   = { lose_weight: 'Weight Loss', build_muscle: 'Muscle Building', maintain: 'Maintenance' }
  const dietLabel   = { non_veg: '🍗 Non-Vegetarian', vegetarian: '🥚 Vegetarian', vegan: '🌱 Vegan' }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
          <Salad size={22} className="text-emerald-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">AI Diet Planner</h1>
          <p className="text-slate-400 text-sm">Personalized meal plan based on your body & goals</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="card">
          <h2 className="font-semibold mb-4">Your Details</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            {[['Weight (kg)', 'weight', '70'], ['Height (cm)', 'height', '170'], ['Age', 'age', '25']].map(([label, name, ph]) => (
              <div key={name}>
                <label className="label">{label}</label>
                <input className="input" type="number" placeholder={ph}
                  {...register(name, { required: true, min: 1 })} />
              </div>
            ))}
            <div>
              <label className="label">Goal</label>
              <select className="input" {...register('goal', { required: true })}>
                <option value="lose_weight">🔥 Lose Weight</option>
                <option value="build_muscle">💪 Build Muscle</option>
                <option value="maintain">⚖️ Maintain Weight</option>
              </select>
            </div>
            <div>
              <label className="label">Diet Preference</label>
              <select className="input" {...register('diet', { required: true })}>
                <option value="non_veg">🍗 Non-Vegetarian</option>
                <option value="vegetarian">🥚 Vegetarian</option>
                <option value="vegan">🌱 Vegan</option>
              </select>
            </div>
            <div>
              <label className="label">Allergies (optional)</label>
              <input className="input" placeholder="e.g. nuts, dairy, gluten"
                {...register('allergies')} />
            </div>
            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3 flex items-center justify-center gap-2">
              {loading
                ? <><Loader2 size={18} className="animate-spin" /> Generating...</>
                : <><Salad size={18} /> Generate My Plan</>}
            </button>
          </form>
        </div>

        {/* Output */}
        <div className="lg:col-span-2 space-y-4">
          {!diet && !loading && (
            <div className="card flex flex-col items-center justify-center py-16 text-center">
              <Salad size={48} className="text-slate-600 mb-4" />
              <p className="text-slate-400">Fill in your details to get a personalized meal plan.</p>
            </div>
          )}

          {loading && (
            <div className="card flex flex-col items-center justify-center py-16">
              <Loader2 size={40} className="text-emerald-400 animate-spin mb-4" />
              <p className="text-slate-400">Calculating your personalized nutrition plan...</p>
            </div>
          )}

          {diet && !loading && (
            <>
              {/* Plan header badge */}
              {formData && (
                <div className="card bg-emerald-500/10 border-emerald-500/30 flex flex-wrap gap-3 items-center">
                  <span className="badge bg-emerald-500/20 text-emerald-300 text-sm px-3 py-1.5">
                    {goalLabel[formData.goal]}
                  </span>
                  <span className="badge bg-emerald-500/20 text-emerald-300 text-sm px-3 py-1.5">
                    {dietLabel[formData.diet]}
                  </span>
                  <span className="badge bg-emerald-500/20 text-emerald-300 text-sm px-3 py-1.5">
                    {formData.weight}kg · {formData.height}cm · {formData.age}yrs
                  </span>
                </div>
              )}

              {/* Macros */}
              <div className="card">
                <h2 className="font-semibold mb-4">Daily Nutrition Targets</h2>
                <div className="grid grid-cols-4 gap-3 mb-4">
                  {[
                    ['Calories', diet.calories, 'kcal', 'text-primary'],
                    ['Protein',  diet.protein,  'g',    'text-blue-400'],
                    ['Carbs',    diet.carbs,    'g',    'text-amber-400'],
                    ['Fat',      diet.fat,      'g',    'text-rose-400'],
                  ].map(([l, v, u, c]) => (
                    <div key={l} className="bg-dark rounded-xl p-3 text-center">
                      <p className={`text-2xl font-bold ${c}`}>{v}</p>
                      <p className="text-xs text-slate-400">{l} ({u})</p>
                    </div>
                  ))}
                </div>
                {/* Macro bar */}
                <div className="flex h-3 rounded-full overflow-hidden gap-0.5">
                  {[
                    ['Protein', (diet.protein * 4 / diet.calories) * 100, 'bg-blue-500'],
                    ['Carbs',   (diet.carbs   * 4 / diet.calories) * 100, 'bg-amber-500'],
                    ['Fat',     (diet.fat     * 9 / diet.calories) * 100, 'bg-rose-500'],
                  ].map(([l, pct, c]) => (
                    <div key={l} className={`${c} rounded-full`} style={{ width: `${pct}%` }}
                      title={`${l}: ${Math.round(pct)}%`} />
                  ))}
                </div>
                <div className="flex gap-4 mt-2 text-xs text-slate-400">
                  {[['Protein', 'bg-blue-500'], ['Carbs', 'bg-amber-500'], ['Fat', 'bg-rose-500']].map(([l, c]) => (
                    <span key={l} className="flex items-center gap-1.5">
                      <span className={`w-2.5 h-2.5 rounded-full ${c}`} />{l}
                    </span>
                  ))}
                </div>
              </div>

              {/* Meal Plan */}
              <div className="card">
                <h2 className="font-semibold mb-4">Meal Plan</h2>
                <div className="space-y-3">
                  {diet.meals.map((meal, i) => (
                    <div key={i} className="bg-dark rounded-xl p-4">
                      <p className="text-sm font-semibold text-emerald-400 mb-2">{meal.time}</p>
                      <ul className="space-y-1">
                        {meal.items.map((item, j) => (
                          <li key={j} className="text-sm text-slate-300 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shopping List */}
              <div className="card">
                <h2 className="font-semibold mb-4">Shopping List</h2>
                <div className="flex flex-wrap gap-2">
                  {diet.shopping.map((item, i) => (
                    <span key={i}
                      className="bg-dark border border-dark-border text-slate-300 text-sm px-3 py-1.5 rounded-full">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <button onClick={() => setDiet(null)}
                className="btn-secondary w-full flex items-center justify-center gap-2">
                <RefreshCw size={16} /> Change Preferences
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
