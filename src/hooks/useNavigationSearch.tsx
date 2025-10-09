import { SearchBarProps } from 'react-native-screens';
import { colors } from '../constants/Tokens.ts';
import { useLayoutEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const defaultSearchOptions: SearchBarProps = {
  tintColor: colors.primary,
  textColor: colors.text,
  hideWhenScrolling: false,
};

export const useNavigationSearch = ({
  searchBarOptions,
}: {
  searchBarOptions?: SearchBarProps;
}) => {
  const [search, setSearch] = useState('');
  const navigation = useNavigation();

  const handleOnChangeText: SearchBarProps['onChangeText'] = ({
    nativeEvent: { text },
  }) => {
    setSearch(text);
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerSearchBarOptions: {
        ...defaultSearchOptions,
        ...searchBarOptions,
        onChangeText: handleOnChangeText,
      },
    });
  }, [navigation, searchBarOptions]);

  return { search };
};
