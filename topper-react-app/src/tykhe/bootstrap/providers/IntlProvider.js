import { object } from 'prop-types';
import { useIntl } from '../hooks';

const IntlProvider = ({
  keys,
  variables,
  children
}) => {
  const locales = useIntl({
    keys,
    variables
  });
  return children(locales);
};

IntlProvider.propTypes = {
  keys: object.isRequired,
  variables: object
};
IntlProvider.defaultProps = {
  variables: {}
};
export default IntlProvider;