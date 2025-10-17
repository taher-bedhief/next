{
  "component": "LoginPage",
  "imports": [
    { "name": "Logo", "from": "@/assets/Logo" },
    { "name": "LoginForm", "from": "@/components/forms/LoginForm" },
    { "name": "Link", "from": "next/link" }
  ],
  "structure": {
    "type": "div",
    "props": {
      "className": "max-w-xl px-default mx-auto pt-12 pb-20"
    },
    "children": [
      {
        "type": "div",
        "props": {
          "className": "flex text-center flex-col items-center"
        },
        "children": [
          { "type": "Logo" },
          {
            "type": "p",
            "props": { "className": "my-3" },
            "children": ["Login with your email & password"]
          }
        ]
      },
      { "type": "LoginForm" },
      {
        "type": "div",
        "props": {
          "className": "flex-1 h-0.5 bg-muted my-6"
        }
      },
      {
        "type": "p",
        "props": { "className": "text-center" },
        "children": [
          "Don't have any account? ",
          {
            "type": "Link",
            "props": {
              "href": "/register",
              "type": "button",
              "className": "text-primary hover:underline"
            },
            "children": ["Register"]
          }
        ]
      }
    ]
  },
  "export": "default"
}
