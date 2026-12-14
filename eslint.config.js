import js from '@eslint/js'
import react from 'eslint-plugin-react'
import globals from 'globals'
export default [{ignores:['.wrangler/**','dist/**','.ssr/**']},js.configs.recommended,{files:['**/*.{js,jsx,mjs}'],languageOptions:{globals:{...globals.browser,...globals.node},parserOptions:{ecmaFeatures:{jsx:true}}},plugins:{react},rules:{'react/jsx-key':'error','react/jsx-no-undef':'error','react/jsx-uses-vars':'error'}}]
