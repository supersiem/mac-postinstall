import type { apptype } from "./types";

export const config = [
  {
    'name': "Terminal",
    'hint': "Kies welke terminals je wilt hebben",
    'apps': [
      {
        'name': 'Ghostty',
        'filename': './scripts/terminals/ghostty.ts'
      },
      {
        'name': 'Alacritty',
        'filename': './scripts/terminals/alacritty.ts'
      }
    ]
  },
  {
    'name': 'Code Editor',
    'hint': 'Wat moet je zonder doen?',
    'apps': [
      {
        'name': 'Helix',
        'command': 'brew install helix'
      },
      {
        'name': 'Vscode',
        'command': 'brew install --cask visual-studio-code'
      },
      {
        'name': 'Neovim',
        'command': 'brew install neovim'
      },
      {
        'name': 'Webstorm',
        'command': 'brew install --cask webstorm'
      },
      {
        'name': 'Cursor',
        'command': 'brew install --cask cursor'
      }
    ]
  },
  {
    'name': 'Macos is fucking slecht soms',
    'hint': 'Maar deze maken het beter',
    'apps': [
      {
        'name': 'Raycast',
        'command': 'brew install --cask raycast'
      },
      {
        'name': 'Rosetta 2',
        'command': '     softwareupdate --install-rosetta --agree-to-license'
      },
      {
        'name': 'FineTune (Audio mixer)',
        'command': 'brew install --cask finetune'
      },
      {
        'name': 'keepingyouawake',
        'command': 'brew install --cask keepingyouawake'
      },
      {
        'name': 'Aldente',
        'command': 'brew install --cask aldente'
      },
      {
        'name': 'Mole (mo)',
        'command': 'brew install mole'
      }
    ]
  },
  {
    'name': 'Browser',
    'hint': 'Je chrome/firefox wraper',
    'apps': [
      {
        'name': 'Zen',
        'command': 'brew install --cask zen'
      },
      {
        'name': 'Helium',
        'command': 'brew install --cask helium-browser'
      },
      {
        'name': 'Firefox',
        'command': 'brew install --cask firefox'
      },
      {
        'name': 'Brave',
        'command': 'brew install --cask brave-browser'
      },
      {
        'name': 'Vivaldi',
        'command': 'brew install --cask vivaldi'
      },
      {
        'name': 'Microsoft spyware',
        'command': 'brew install --cask microsoft-edge'
      },
      {
        'name': 'Google spyware',
        'command': 'brew install --cask google-chrome'
      },
      {
        'name': 'Dead software',
        'command': 'brew install --cask arc'
      }
    ]
  }
] as apptype[]
