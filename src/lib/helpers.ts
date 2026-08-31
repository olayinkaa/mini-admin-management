import { startCase, toLower } from "lodash-es";

export function capitalize(str: string) {
    return startCase(toLower(str));
}
