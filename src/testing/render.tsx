import { system } from "@/atoms/ui/theme";
import { ChakraProvider } from "@chakra-ui/react";
import { render as rtlRender } from "@testing-library/react";

export function render(ui: React.ReactNode) {
  return rtlRender(<>{ui}</>, {
    wrapper: (props: React.PropsWithChildren) => (
      <ChakraProvider value={system}>{props.children}</ChakraProvider>
    ),
  });
}
