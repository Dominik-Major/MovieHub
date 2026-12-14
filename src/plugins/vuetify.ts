import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'moviehubDark',
    themes: {
      moviehubDark: {
        dark: true,
        colors: {
          background: '#0F1117',
          surface: '#191C24',
          primary: '#F5C518',
          secondary: '#9CA3AF',
          'on-primary': '#0F1117',
          'on-background': '#F5F5F5',
          'on-surface': '#F5F5F5',
          error: '#EF4444',
          success: '#22C55E',
        },
      },
    },
  },
})
