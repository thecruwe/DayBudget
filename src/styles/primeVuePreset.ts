import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const dayBudgetPreset = definePreset(Aura, {
    primitive: {
        blue: {
            50: '#eff6ff',
            100: '#d5e8ff',
            200: '#b5d6ff',
            300: '#86baff',
            400: '#4a92ff',
            500: '#0066ff',
            600: '#1856d6',
            700: '#1d4abb',
            800: '#1e3e98',
            900: '#1d3681',
            950: '#172554',
        },
        emerald: {
            50: '#ecfdf5',
            100: '#E0F6E9',
            200: '#C2E8D2',
            300: '#96D4B2',
            400: '#5CB98B',
            500: '#019964',
            600: '#008252',
            700: '#006A3F',
            800: '#005831',
            900: '#004C28',
            950: '#022c22',
        },
        pine: {
          50: '#EFF6F1',
          100: '#DCEBE1',
          200: '#B7D6C1',
          300: '#8CBAA0',
          400: '#5A997B',
          500: '#1F4D3A',
          600: '#1B4232',
          700: '#16362A',
          800: '#122B22',
          900: '#0D2019',
          950: '#081410',
        },
        stone: {
          0: '#FFFFFF',
          50: '#F6F8F5',
          100: '#EFF3EE',
          200: '#DEE5DB',
          300: '#C6D0C1',
          400: '#9FAC98',
          500: '#5C6B60',
          600: '#48544A',
          700: '#3A4438',
          800: '#252D24',
          900: '#17201B',
          950: '#0E140F',
        },
        sky: {
            50: '#EFF6FF',
            100: '#E4F0FF',
            200: '#C9E0FF',
            300: '#9FC8FF',
            400: '#6FAAFF',
            500: '#4096FF',
            600: '#2975E6',
            700: '#2267C2',
            800: '#1F5099',
            900: '#1D4580',
            950: '#142B4D',
        },
        orange: {
            50: '#FFF8F3',
            100: '#FFEBDD',
            200: '#FFD2B3',
            300: '#FFB380',
            400: '#F9954F',
            500: '#EB7535',
            600: '#DE601E',
            700: '#C24512',
            800: '#A33D1B',
            900: '#7D361E',
            950: '#431407',
        },
        red: {
            50: '#fef2f2',
            100: '#FFE1E1',
            200: '#FFBDBE',
            300: '#F98F91',
            400: '#E96266',
            500: '#D64148',
            600: '#D82F40',
            700: '#B92D2D',
            800: '#982727',
            900: '#7f1d1d',
            950: '#450a0a',
        },
    },
    semantic: {
        primary: {
            50: '{pine.50}',
            100: '{pine.100}',
            200: '{pine.200}',
            300: '{pine.300}',
            400: '{pine.400}',
            500: '{pine.500}',
            600: '{pine.600}',
            700: '{pine.700}',
            800: '{pine.800}',
            900: '{pine.900}',
            950: '{pine.950}',
        },
      panel: {
        background: '#12241D',
        color: '#EAF2EC',
        mutedColor: '#A9CBB9',
        tagline: '#DCEAE1',
        copyright: '#6E8A78',
      },
      gauge: {
        accent: '#7BC7A4',
      },
        colorScheme: {
            light: {
                surface: {
                  0: '{stone.0}', 50: '{stone.50}', 100: '{stone.100}',
                  200: '{stone.200}', 300: '{stone.300}', 400: '{stone.400}',
                  500: '{stone.500}', 600: '{stone.600}', 700: '{stone.700}',
                  800: '{stone.800}', 900: '{stone.900}', 950: '{stone.950}',
                },
                text: { sub: '{surface.400}' },
                content: {
                    alt: '{surface.400}',
                    block: '{surface.100}',
                    core: '{surface.400}',
                    frame: '{surface.300}',
                    sub: '{surface.300}',
                },
            },
            dark: {
                text: { sub: '{surface.400}' },
                content: {
                    alt: '{surface.500}',
                    block: '{surface.800}',
                    core: '{surface.400}',
                    frame: '{surface.600}',
                    sub: '{surface.600}',
                },
            },
        },
    },
    components: {
        tooltip: { root: { maxWidth: '443px' } },
        badge: {
            colorScheme: {
                light: { success: { background: '{emerald.500}' } },
                dark: {
                    success: {
                        background: '{emerald.400}',
                        color: '{emerald.950}',
                    },
                },
            },
        },
        button: {
            root: {
                paddingY: '4px',
                paddingX: '10.5px',
                sm: {
                    paddingY: '3px',
                    paddingX: '8.75px',
                },
                lg: {
                    paddingY: '5.5px',
                    paddingX: '12.25px',
                },
            },
            colorScheme: {
                light: {
                    root: {
                        success: {
                            background: '{emerald.500}',
                            hoverBackground: '{emerald.600}',
                            activeBackground: '{emerald.700}',
                            borderColor: '{emerald.500}',
                            hoverBorderColor: '{emerald.600}',
                            activeBorderColor: '{emerald.700}',
                            focusRing: { color: '{emerald.500}' },
                        },
                    },
                    outlined: {
                        secondary: { borderColor: '{surface.300}' },
                        plain: { borderColor: '{surface.300}' },
                        success: {
                            hoverBackground: '{emerald.50}',
                            activeBackground: '{emerald.100}',
                            borderColor: '{emerald.200}',
                            color: '{emerald.500}',
                        },
                    },
                    text: {
                        success: {
                            hoverBackground: '{emerald.50}',
                            activeBackground: '{emerald.100}',
                            color: '{emerald.500}',
                        },
                    },
                },
                dark: {
                    root: {
                        success: {
                            background: '{emerald.400}',
                            hoverBackground: '{emerald.300}',
                            activeBackground: '{emerald.200}',
                            borderColor: '{emerald.400}',
                            hoverBorderColor: '{emerald.300}',
                            activeBorderColor: '{emerald.200}',
                            color: '{emerald.950}',
                            hoverColor: '{emerald.950}',
                            activeColor: '{emerald.950}',
                            focusRing: { color: '{emerald.400}' },
                        },
                    },
                    outlined: {
                        success: {
                            hoverBackground: 'color-mix(in srgb, {emerald.400}, transparent 96%)',
                            activeBackground: 'color-mix(in srgb, {emerald.400}, transparent 84%)',
                            borderColor: '{emerald.700}',
                            color: '{emerald.400}',
                        },
                    },
                    text: {
                        success: {
                            hoverBackground: 'color-mix(in srgb, {emerald.400}, transparent 96%)',
                            activeBackground: 'color-mix(in srgb, {emerald.400}, transparent 84%)',
                            color: '{emerald.400}',
                        },
                    },
                },
            },
        },
        inlinemessage: {
            colorScheme: {
                light: {
                    success: {
                        background: 'color-mix(in srgb, {emerald.50}, transparent 5%)',
                        borderColor: '{emerald.200}',
                        color: '{emerald.600}',
                        shadow: '0px 4px 8px 0px color-mix(in srgb, {emerald.500}, transparent 96%)',
                    },
                },
                dark: {
                    success: {
                        background: 'color-mix(in srgb, {emerald.500}, transparent 84%)',
                        borderColor: 'color-mix(in srgb, {emerald.700}, transparent 64%)',
                        color: '{emerald.500}',
                        shadow: '0px 4px 8px 0px color-mix(in srgb, {emerald.500}, transparent 96%)',
                    },
                },
            },
        },
        message: {
            colorScheme: {
                light: {
                    success: {
                        background: 'color-mix(in srgb, {emerald.50}, transparent 5%)',
                        borderColor: '{emerald.200}',
                        color: '{emerald.600}',
                        shadow: '0px 4px 8px 0px color-mix(in srgb, {emerald.500}, transparent 96%)',
                        closeButton: {
                            hoverBackground: '{emerald.100}',
                            focusRing: {
                                color: '{emerald.600}',
                                shadow: 'none',
                            },
                        },
                        outlined: {
                            color: '{emerald.600}',
                            borderColor: '{emerald.600}',
                        },
                        simple: { color: '{emerald.600}' },
                    },
                },
                dark: {
                    success: {
                        background: 'color-mix(in srgb, {emerald.500}, transparent 84%)',
                        borderColor: 'color-mix(in srgb, {emerald.700}, transparent 64%)',
                        color: '{emerald.500}',
                        shadow: '0px 4px 8px 0px color-mix(in srgb, {emerald.500}, transparent 96%)',
                        closeButton: {
                            hoverBackground: 'rgba(255, 255, 255, 0.05)',
                            focusRing: {
                                color: '{emerald.500}',
                                shadow: 'none',
                            },
                        },
                        outlined: {
                            color: '{emerald.500}',
                            borderColor: '{emerald.500}',
                        },
                        simple: { color: '{emerald.500}' },
                    },
                },
            },
        },
        password: {
            colorScheme: {
                light: { strength: { strongBackground: '{emerald.500}' } },
                dark: { strength: { strongBackground: '{emerald.400}' } },
            },
        },
        progressspinner: {
            colorScheme: {
                light: { root: { colorThree: '{emerald.500}' } },
                dark: { root: { colorThree: '{emerald.400}' } },
            },
        },
        tag: {
            colorScheme: {
                light: {
                    success: {
                        background: '{emerald.100}',
                        color: '{emerald.700}',
                    },
                },
                dark: {
                    success: {
                        background: 'color-mix(in srgb, {emerald.500}, transparent 84%)',
                        color: '{emerald.300}',
                    },
                },
            },
        },
        toast: {
            colorScheme: {
                light: {
                    success: {
                        background: 'color-mix(in srgb, {emerald.50}, transparent 5%)',
                        borderColor: '{emerald.200}',
                        color: '{emerald.600}',
                        shadow: '0px 4px 8px 0px color-mix(in srgb, {emerald.500}, transparent 96%)',
                        closeButton: {
                            hoverBackground: '{emerald.100}',
                            focusRing: {
                                color: '{emerald.600}',
                                shadow: 'none',
                            },
                        },
                    },
                },
                dark: {
                    success: {
                        background: 'color-mix(in srgb, {emerald.500}, transparent 84%)',
                        borderColor: 'color-mix(in srgb, {emerald.700}, transparent 64%)',
                        color: '{emerald.500}',
                        shadow: '0px 4px 8px 0px color-mix(in srgb, {emerald.500}, transparent 96%)',
                        closeButton: {
                            hoverBackground: 'rgba(255, 255, 255, 0.05)',
                            focusRing: {
                                color: '{emerald.500}',
                                shadow: 'none',
                            },
                        },
                    },
                },
            },
        },
        togglebutton: {
            content: {
                padding: '0.5px 10.5px',
                sm: { padding: '0px 10.5px' },
                lg: { padding: '2.25px 10.5px' },
            },
            root: { padding: '3.5px 1.5px' },
        },
        autocomplete: {
            root: {
                paddingX: '11.5px',
                paddingY: '4px',
            },
        },
        chip: { root: { paddingY: '3px' } },
        inputtext: {
            root: {
                paddingY: '4px',
                paddingX: '11.5px',
                sm: {
                    paddingY: '2.89px',
                    paddingX: '9.75px',
                },
                lg: {
                    paddingY: '5.64px',
                    paddingX: '13.25px',
                },
            },
        },
    },
});
