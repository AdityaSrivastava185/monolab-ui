'use client';

import { useFetchSearch } from 'fumadocs-core/search/client';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogFooter,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search';

export function DocsSearch({
  open,
  onOpenChange,
}: Pick<SharedProps, 'open' | 'onOpenChange'>) {
  const search = useFetchSearch();
  const { dialogHandle } = useSearchContext();

  return (
    <SearchDialog  {...search}
      open={open}
      onOpenChange={onOpenChange}
      dialogHandle={dialogHandle}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList />
        <SearchDialogFooter />
      </SearchDialogContent>
    </SearchDialog>
  );
}