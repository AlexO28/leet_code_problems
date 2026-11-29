# You are given two 0-indexed strings word1 and word2.
# A move consists of choosing two indices i and j such that 0 <= i < word1.length and 0 <= j < word2.length and swapping word1[i] with word2[j].
# Return true if it is possible to get the number of distinct characters in word1 and word2 to be equal with exactly one move. Return false otherwise.
from collections import Counter


class Solution:
    def isItPossible(self, word1: str, word2: str) -> bool:
        freq_dict_1 = Counter(word1)
        freq_dict_2 = Counter(word2)
        keys1 = list(freq_dict_1.keys())
        keys2 = list(freq_dict_2.keys())
        for key1 in keys1:
            for key2 in keys2:
                self.save_add(freq_dict_1, key2)
                self.save_add(freq_dict_2, key1)
                self.save_delete(freq_dict_1, key1)
                self.save_delete(freq_dict_2, key2)
                if self.are_equal(freq_dict_1, freq_dict_2):
                    return True
                self.save_delete(freq_dict_2, key1)
                self.save_delete(freq_dict_1, key2)
                self.save_add(freq_dict_2, key2)
                self.save_add(freq_dict_1, key1)
        return False
                
    def save_add(self, freq_dict, key):
        if key in freq_dict:
            freq_dict[key] += 1
        else:
            freq_dict[key] = 1

    def save_delete(self, freq_dict, key):
        if freq_dict[key] == 1:
            del freq_dict[key]
        else:
            freq_dict[key] -= 1

    def are_equal(self, freq_dict_1, freq_dict_2):
        return len(set(freq_dict_1.keys())) == len(set(freq_dict_2.keys()))
